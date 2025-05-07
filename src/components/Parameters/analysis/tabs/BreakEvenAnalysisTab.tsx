
import React from 'react';
import { useParameters } from '@/contexts/ParametersContext';
import { BreakEvenChart } from '@/components/Parameters/analysis/BreakEvenChart';
import { Card } from '@/components/ui/card';
import { ChartContainer } from '@/components/ui/chart';
import { DerivedParameters } from '@/components/Parameters/analysis/DerivedParameters';

export const BreakEvenAnalysisTab = () => {
  const { formData } = useParameters();
  
  // حساب المقاييس المشتقة
  const unitPrice = formData.unitDirectCost * (1 + formData.profitMarginPercentage / 100);
  const breakEvenUnits = formData.monthlyFixedCost / (unitPrice - formData.unitDirectCost);
  const breakEvenRevenue = breakEvenUnits * unitPrice;
  
  // حساب المقاييس الإضافية للعرض
  const monthlySales = formData.monthlyUnits * unitPrice;
  const monthlyDirectCosts = formData.monthlyUnits * formData.unitDirectCost;
  const profitMarginPercentage = formData.profitMarginPercentage.toFixed(1);
  
  const derivedMetrics = {
    monthlySales,
    monthlyDirectCosts,
    profitMarginPercentage
  };
  
  const chartConfig = {
    unitCost: formData.unitDirectCost,
    unitsPerMonth: formData.monthlyUnits,
    fixedCost: formData.monthlyFixedCost,
    profitMargin: formData.profitMarginPercentage / 100
  };
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-4 col-span-1 md:col-span-1 bg-muted/10 hover:bg-muted/20 transition-colors">
          <h3 className="text-lg font-medium mb-2">نقطة التعادل</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">عدد الوحدات:</p>
              <p className="text-2xl font-bold text-primary">{breakEvenUnits.toFixed(0)} وحدة</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">الإيرادات عند نقطة التعادل:</p>
              <p className="text-2xl font-bold text-primary">{breakEvenRevenue.toFixed(2)} ريال</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 col-span-1 md:col-span-2 bg-muted/10 hover:bg-muted/20 transition-colors">
          <h3 className="text-lg font-medium mb-4">معلومات إضافية</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">سعر بيع الوحدة:</p>
              <p className="text-xl font-bold text-primary">{unitPrice.toFixed(2)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">هامش الربح للوحدة:</p>
              <p className="text-xl font-bold text-primary">{(unitPrice - formData.unitDirectCost).toFixed(2)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">نسبة المساهمة:</p>
              <p className="text-xl font-bold text-primary">{((unitPrice - formData.unitDirectCost) / unitPrice * 100).toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">الوحدات الشهرية الحالية:</p>
              <p className="text-xl font-bold text-primary">{formData.monthlyUnits} وحدة</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-4">
        <h3 className="text-lg font-medium mb-4">رسم بياني لنقطة التعادل</h3>
        <div className="h-[350px]">
          <BreakEvenChart config={chartConfig} />
        </div>
      </Card>

      <DerivedParameters derivedMetrics={derivedMetrics} />
    </div>
  );
};
