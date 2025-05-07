
import React from 'react';
import { useParameters } from '@/contexts/ParametersContext';
import { CostDistributionChart } from '@/components/Parameters/analysis/CostDistributionChart';
import { Card } from '@/components/ui/card';

export const CostAnalysisTab = () => {
  const { formData } = useParameters();
  
  // حساب التكاليف
  const unitPrice = formData.unitDirectCost * (1 + formData.profitMarginPercentage / 100);
  const totalDirectCost = formData.monthlyUnits * formData.unitDirectCost;
  const totalRevenue = formData.monthlyUnits * unitPrice;
  const totalProfit = totalRevenue - totalDirectCost - formData.monthlyFixedCost;
  const profitPercentage = (totalProfit / totalRevenue) * 100;
  
  // بيانات توزيع التكاليف
  const costDistribution = [
    { name: 'التكلفة المباشرة', value: totalDirectCost },
    { name: 'التكلفة الثابتة', value: formData.monthlyFixedCost },
    { name: 'الربح الصافي', value: totalProfit > 0 ? totalProfit : 0 }
  ];
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-muted/10 hover:bg-muted/20 transition-colors">
          <h3 className="text-md font-medium mb-2">التكاليف المباشرة</h3>
          <p className="text-2xl font-bold text-primary">{totalDirectCost.toFixed(2)} ريال</p>
          <p className="text-xs text-muted-foreground mt-1">
            ({((totalDirectCost / (totalDirectCost + formData.monthlyFixedCost)) * 100).toFixed(1)}% من إجمالي التكاليف)
          </p>
        </Card>
        
        <Card className="p-4 bg-muted/10 hover:bg-muted/20 transition-colors">
          <h3 className="text-md font-medium mb-2">التكاليف الثابتة</h3>
          <p className="text-2xl font-bold text-primary">{formData.monthlyFixedCost.toFixed(2)} ريال</p>
          <p className="text-xs text-muted-foreground mt-1">
            ({((formData.monthlyFixedCost / (totalDirectCost + formData.monthlyFixedCost)) * 100).toFixed(1)}% من إجمالي التكاليف)
          </p>
        </Card>
        
        <Card className="p-4 bg-muted/10 hover:bg-muted/20 transition-colors">
          <h3 className="text-md font-medium mb-2">إجمالي الإيرادات</h3>
          <p className="text-2xl font-bold text-primary">{totalRevenue.toFixed(2)} ريال</p>
          <p className="text-xs text-muted-foreground mt-1">
            (الربح الصافي: {totalProfit > 0 ? totalProfit.toFixed(2) : 0} ريال)
          </p>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-4 col-span-1 md:col-span-1">
          <h3 className="text-lg font-medium mb-4">تفاصيل التكاليف</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">تكلفة الوحدة المباشرة:</p>
              <p className="text-xl font-bold">{formData.unitDirectCost.toFixed(2)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">سعر البيع للوحدة:</p>
              <p className="text-xl font-bold">{unitPrice.toFixed(2)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">هامش الربح للوحدة:</p>
              <p className="text-xl font-bold">{(unitPrice - formData.unitDirectCost).toFixed(2)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">نسبة الربح الإجمالية:</p>
              <p className="text-xl font-bold">{profitPercentage > 0 ? profitPercentage.toFixed(1) : 0}%</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4 col-span-1 md:col-span-2">
          <h3 className="text-lg font-medium mb-4">توزيع التكاليف</h3>
          <div className="h-[300px]">
            <CostDistributionChart data={costDistribution} />
          </div>
        </Card>
      </div>
    </div>
  );
};
