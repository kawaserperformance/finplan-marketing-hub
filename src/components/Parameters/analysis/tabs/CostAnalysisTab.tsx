
import React, { useMemo } from 'react';
import { useParameters } from '@/contexts/ParametersContext';
import { CostDistributionChart } from '@/components/Parameters/analysis/CostDistributionChart';
import { Card } from '@/components/ui/card';

export const CostAnalysisTab = () => {
  const { formData } = useParameters();
  
  // استخدام useMemo لحساب التكاليف والقيم المشتقة لتجنب إعادة الحساب عند إعادة الرندر
  const {
    unitPrice,
    totalDirectCost,
    totalRevenue,
    totalProfit,
    profitPercentage,
    directCostPercentage,
    fixedCostPercentage,
  } = useMemo(() => {
    const unitPrice = formData.unit_direct_cost * (1 + formData.profit_margin_percentage / 100);
    const totalDirectCost = formData.monthly_units * formData.unit_direct_cost;
    const totalRevenue = formData.monthly_units * unitPrice;
    const totalProfit = totalRevenue - totalDirectCost - formData.monthly_fixed_cost;
    const profitPercentage = (totalProfit / totalRevenue) * 100;
    
    const totalCosts = totalDirectCost + formData.monthly_fixed_cost;
    const directCostPercentage = totalCosts > 0 ? (totalDirectCost / totalCosts) * 100 : 0;
    const fixedCostPercentage = totalCosts > 0 ? (formData.monthly_fixed_cost / totalCosts) * 100 : 0;
    
    return {
      unitPrice,
      totalDirectCost,
      totalRevenue,
      totalProfit,
      profitPercentage,
      directCostPercentage,
      fixedCostPercentage,
    };
  }, [formData]);
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-muted/10 hover:bg-muted/20 transition-colors">
          <h3 className="text-md font-medium mb-2">التكاليف المباشرة</h3>
          <p className="text-2xl font-bold text-primary">{totalDirectCost.toFixed(2)} ريال</p>
          <p className="text-xs text-muted-foreground mt-1">
            ({directCostPercentage.toFixed(1)}% من إجمالي التكاليف)
          </p>
        </Card>
        
        <Card className="p-4 bg-muted/10 hover:bg-muted/20 transition-colors">
          <h3 className="text-md font-medium mb-2">التكاليف الثابتة</h3>
          <p className="text-2xl font-bold text-primary">{formData.monthly_fixed_cost.toFixed(2)} ريال</p>
          <p className="text-xs text-muted-foreground mt-1">
            ({fixedCostPercentage.toFixed(1)}% من إجمالي التكاليف)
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
              <p className="text-xl font-bold">{formData.unit_direct_cost.toFixed(2)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">سعر البيع للوحدة:</p>
              <p className="text-xl font-bold">{unitPrice.toFixed(2)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">هامش الربح للوحدة:</p>
              <p className="text-xl font-bold">{(unitPrice - formData.unit_direct_cost).toFixed(2)} ريال</p>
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
            <CostDistributionChart 
              monthlyUnits={formData.monthly_units}
              unitDirectCost={formData.unit_direct_cost}
              monthlyFixedCost={formData.monthly_fixed_cost}
              variableCostPercentage={formData.variable_cost_percentage}
              sellingPrice={unitPrice}
            />
          </div>
        </Card>
      </div>
    </div>
  );
};
