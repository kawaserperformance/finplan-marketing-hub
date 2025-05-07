
import { useState, useEffect, lazy, Suspense, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, PieChart } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useParameters } from "@/contexts/ParametersContext";
import { calculateSellingPrice, calculateBreakEvenPoint, calculateMonthlyProfit, calculateInvestmentReturn } from "@/utils/parameterCalculations";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

// تحميل المكونات بشكل كسول
const EmptyAnalysisState = lazy(() => import('./analysis/EmptyAnalysisState').then(module => ({ default: module.EmptyAnalysisState })));
const AnalysisCards = lazy(() => import('./analysis/AnalysisCards'));
const DerivedParameters = lazy(() => import('./analysis/DerivedParameters').then(module => ({ default: module.DerivedParameters })));

const ParameterAnalysis = () => {
  const { formData } = useParameters();
  const [showAnalysis, setShowAnalysis] = useState(false);

  // استخدام useMemo لحساب القيم المشتقة لتجنب إعادة الحساب عند إعادة الرندر
  const {
    sellingPrice,
    breakEvenPoint,
    monthlyProfit,
    investmentReturn,
    derivedMetrics
  } = useMemo(() => {
    const price = calculateSellingPrice(formData.unit_direct_cost, formData.profit_margin_percentage);
    
    const bePoint = calculateBreakEvenPoint(
      formData.monthly_fixed_cost,
      formData.unit_direct_cost,
      formData.profit_margin_percentage,
      formData.variable_cost_percentage
    );
    
    const profit = calculateMonthlyProfit(
      formData.monthly_units,
      formData.unit_direct_cost,
      formData.monthly_fixed_cost,
      formData.profit_margin_percentage,
      formData.variable_cost_percentage
    );
    
    const invReturn = calculateInvestmentReturn(formData.initial_investment, profit);

    // Calculate the derived metrics for the component
    const metrics = {
      monthlySales: price * formData.monthly_units,
      monthlyDirectCosts: formData.unit_direct_cost * formData.monthly_units,
      profitMarginPercentage: calculateProfitMarginPercentage(profit, price * formData.monthly_units)
    };

    return {
      sellingPrice: price,
      breakEvenPoint: bePoint,
      monthlyProfit: profit,
      investmentReturn: invReturn,
      derivedMetrics: metrics
    };
  }, [formData]);
  
  // تحديد ما إذا كان سيتم عرض التحليل بناءً على البيانات المدخلة
  useEffect(() => {
    setShowAnalysis(formData.unit_direct_cost !== 0 || formData.profit_margin_percentage !== 0);
  }, [formData.unit_direct_cost, formData.profit_margin_percentage]);
  
  return (
    <Card className="h-full shadow-lg bg-gradient-to-br from-background to-muted/30 border-none hover:shadow-xl transition-all">
      <CardHeader className="pb-2 bg-muted/20 rounded-t-lg">
        <div className="flex items-center space-x-2 space-x-reverse">
          <TrendingUp className="h-5 w-5 text-primary" />
          <CardTitle className="text-xl">تحليل المعلمات</CardTitle>
        </div>
        <CardDescription className="text-sm">
          نتائج حسابية بناءً على المعلمات المدخلة
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        {!showAnalysis ? (
          <Suspense fallback={<div className="flex justify-center py-6"><LoadingSpinner size="small" /></div>}>
            <EmptyAnalysisState />
          </Suspense>
        ) : (
          <div className="space-y-6 animate-fade-in">
            <Suspense fallback={<div className="flex justify-center py-6"><LoadingSpinner size="small" /></div>}>
              <AnalysisCards 
                sellingPrice={sellingPrice}
                breakEvenPoint={breakEvenPoint}
                monthlyProfit={monthlyProfit}
                investmentReturn={investmentReturn}
              />
            </Suspense>
            
            <Separator className="my-4 bg-primary/20" />
            
            <Suspense fallback={<div className="flex justify-center py-6"><LoadingSpinner size="small" /></div>}>
              <DerivedParameters 
                derivedMetrics={derivedMetrics}
              />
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
