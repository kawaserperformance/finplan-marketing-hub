
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Info } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  calculateSellingPrice,
  calculateBreakEvenPoint,
  calculateMonthlyProfit,
  calculateInvestmentReturn
} from "@/utils/parameterCalculations";

interface BusinessParametersFormData {
  monthly_units: number;
  unit_direct_cost: number;
  monthly_fixed_cost: number;
  profit_margin_percentage: number;
  variable_cost_percentage: number;
  initial_investment: number;
  tofu_percentage: number;
  mofu_percentage: number;
  bofu_percentage: number;
}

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
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <Info className="h-8 w-8 text-muted-foreground opacity-50 mb-2" />
            <p className="text-muted-foreground mb-4">أدخل معلمات التكلفة والربحية لعرض التحليلات الحسابية</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 border rounded-md bg-muted/20 space-y-2">
                <div className="flex justify-between">
                  <h3 className="font-semibold">سعر البيع المقترح للوحدة:</h3>
                  <span className="font-bold text-primary">{sellingPrice.toFixed(2)} ريال</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  بناءً على تكلفة الوحدة المباشرة ونسبة هامش الربح المستهدفة
                </p>
              </div>
              
              <div className="p-4 border rounded-md bg-muted/20 space-y-2">
                <div className="flex justify-between">
                  <h3 className="font-semibold">نقطة التعادل الشهرية:</h3>
                  <span className="font-bold text-primary">{Math.ceil(breakEvenPoint)} وحدة</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  عدد الوحدات التي يجب بيعها شهرياً للوصول لنقطة التعادل
                </p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 border rounded-md bg-muted/20 space-y-2">
                <div className="flex justify-between">
                  <h3 className="font-semibold">الربح الشهري المتوقع:</h3>
                  <span className={`font-bold ${monthlyProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {monthlyProfit.toFixed(2)} ريال
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  بناءً على الوحدات الشهرية وسعر البيع والتكاليف
                </p>
              </div>
              
              <div className="p-4 border rounded-md bg-muted/20 space-y-2">
                <div className="flex justify-between">
                  <h3 className="font-semibold">فترة استرداد الاستثمار:</h3>
                  <span className="font-bold text-primary">
                    {investmentReturn > 0 
                      ? `${investmentReturn.toFixed(2)} سنة` 
                      : 'غير محدد'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  الوقت اللازم لاسترداد الاستثمار الأولي من الأرباح
                </p>
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <h3 className="font-semibold">المعلمات الإضافية المشتقة:</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm font-medium">إجمالي المبيعات الشهرية:</p>
                  <p className="text-lg font-bold">
                    {(sellingPrice * formData.monthly_units).toFixed(2)} ريال
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium">إجمالي التكاليف المباشرة الشهرية:</p>
                  <p className="text-lg font-bold">
                    {(formData.unit_direct_cost * formData.monthly_units).toFixed(2)} ريال
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium">نسبة هامش الربح الإجمالية:</p>
                  <p className="text-lg font-bold">
                    {monthlyProfit > 0 && sellingPrice * formData.monthly_units > 0
                      ? ((monthlyProfit / (sellingPrice * formData.monthly_units)) * 100).toFixed(2)
                      : '0.00'}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ParameterAnalysis;
