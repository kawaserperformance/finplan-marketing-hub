
import { useState, useEffect, lazy, Suspense } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { BusinessParametersFormData } from './types';
import { 
  calculateSellingPrice,
  calculateBreakEvenPoint,
  calculateMonthlyProfit,
  calculateInvestmentReturn
} from "@/utils/parameterCalculations";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

// تحميل المكونات بشكل كسول
const EmptyAnalysisState = lazy(() => import('./analysis/EmptyAnalysisState').then(module => ({ default: module.EmptyAnalysisState })));
const PricingBreakEvenCard = lazy(() => import('./analysis/PricingBreakEvenCard').then(module => ({ default: module.PricingBreakEvenCard })));
const ProfitInvestmentCard = lazy(() => import('./analysis/ProfitInvestmentCard').then(module => ({ default: module.ProfitInvestmentCard })));
const DerivedParameters = lazy(() => import('./analysis/DerivedParameters').then(module => ({ default: module.DerivedParameters })));

interface ParameterAnalysisProps {
  formData: BusinessParametersFormData;
}

const ParameterAnalysis = ({ formData }: ParameterAnalysisProps) => {
  const [sellingPrice, setSellingPrice] = useState(0);
  const [breakEvenPoint, setBreakEvenPoint] = useState(0);
  const [monthlyProfit, setMonthlyProfit] = useState(0);
  const [investmentReturn, setInvestmentReturn] = useState(0);
  
  // Recalculate values when form data changes
  useEffect(() => {
    const price = calculateSellingPrice(formData.unit_direct_cost, formData.profit_margin_percentage);
    setSellingPrice(price);
    
    setBreakEvenPoint(calculateBreakEvenPoint(
      formData.monthly_fixed_cost,
      formData.unit_direct_cost,
      formData.profit_margin_percentage,
      formData.variable_cost_percentage
    ));
    
    const profit = calculateMonthlyProfit(
      formData.monthly_units,
      formData.unit_direct_cost,
      formData.monthly_fixed_cost,
      formData.profit_margin_percentage,
      formData.variable_cost_percentage
    );
    setMonthlyProfit(profit);
    
    setInvestmentReturn(calculateInvestmentReturn(formData.initial_investment, profit));
  }, [formData]);
  
  const showAnalysis = formData.unit_direct_cost !== 0 || formData.profit_margin_percentage !== 0;

  // Calculate the derived metrics for the component
  const derivedMetrics = {
    monthlySales: sellingPrice * formData.monthly_units,
    monthlyDirectCosts: formData.unit_direct_cost * formData.monthly_units,
    profitMarginPercentage: calculateProfitMarginPercentage(monthlyProfit, sellingPrice * formData.monthly_units)
  };
  
  return (
    <Card className="mt-6">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <BarChart3 className="h-5 w-5 text-primary" />
          <CardTitle>تحليل المعلمات الحسابية</CardTitle>
        </div>
        <CardDescription>
          نتائج حسابية مبنية على المعلمات المدخلة
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!showAnalysis ? (
          <Suspense fallback={<LoadingSpinner size="small" className="h-24" />}>
            <EmptyAnalysisState />
          </Suspense>
        ) : (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Suspense fallback={<LoadingSpinner size="small" className="h-24" />}>
                <PricingBreakEvenCard 
                  sellingPrice={sellingPrice} 
                  breakEvenPoint={breakEvenPoint} 
                />
              </Suspense>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Suspense fallback={<LoadingSpinner size="small" className="h-24" />}>
                <ProfitInvestmentCard 
                  monthlyProfit={monthlyProfit}
                  investmentReturn={investmentReturn}
                />
              </Suspense>
            </div>
            
            <Separator />
            
            <Suspense fallback={<LoadingSpinner size="small" className="h-24" />}>
              <DerivedParameters derivedMetrics={derivedMetrics} />
            </Suspense>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Helper function for calculating profit margin percentage
const calculateProfitMarginPercentage = (profit: number, totalSales: number): string => {
  if (totalSales > 0) {
    return ((profit / totalSales) * 100).toFixed(2);
  }
  return '0.00';
};

export default ParameterAnalysis;
