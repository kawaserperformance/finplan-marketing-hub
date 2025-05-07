
import React, { useMemo } from 'react';
import { CostDistributionChart } from '@/components/Parameters/analysis/CostDistributionChart';
import { Card } from '@/components/ui/card';
import { BusinessParameters } from '@/types/business';

interface CostAnalysisTabProps {
  businessParams?: BusinessParameters;
}

export const CostAnalysisTab: React.FC<CostAnalysisTabProps> = ({ businessParams }) => {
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
    if (!businessParams) {
      return {
        unitPrice: 0,
        totalDirectCost: 0,
        totalRevenue: 0,
        totalProfit: 0,
        profitPercentage: 0,
        directCostPercentage: 0,
        fixedCostPercentage: 0,
      };
    }
    
    const unitPrice = businessParams.unit_direct_cost * (1 + businessParams.profit_margin_percentage / 100);
    const totalDirectCost = businessParams.monthly_units * businessParams.unit_direct_cost;
    const totalRevenue = businessParams.monthly_units * unitPrice;
    const totalProfit = totalRevenue - totalDirectCost - businessParams.monthly_fixed_cost;
    const profitPercentage = (totalRevenue > 0) ? (totalProfit / totalRevenue) * 100 : 0;
    
    const totalCosts = totalDirectCost + businessParams.monthly_fixed_cost;
    const directCostPercentage = totalCosts > 0 ? (totalDirectCost / totalCosts) * 100 : 0;
    const fixedCostPercentage = totalCosts > 0 ? (businessParams.monthly_fixed_cost / totalCosts) * 100 : 0;
    
    return {
      unitPrice,
      totalDirectCost,
      totalRevenue,
      totalProfit,
      profitPercentage,
      directCostPercentage,
      fixedCostPercentage,
    };
  }, [businessParams]);
  
  if (!businessParams) {
    return null;
  }
  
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
          <p className="text-2xl font-bold text-primary">{businessParams.monthly_fixed_cost.toFixed(2)} ريال</p>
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
              <p className="text-xl font-bold">{businessParams.unit_direct_cost.toFixed(2)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">سعر البيع للوحدة:</p>
              <p className="text-xl font-bold">{unitPrice.toFixed(2)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">هامش الربح للوحدة:</p>
              <p className="text-xl font-bold">{(unitPrice - businessParams.unit_direct_cost).toFixed(2)} ريال</p>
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
              monthlyUnits={businessParams.monthly_units}
              unitDirectCost={businessParams.unit_direct_cost}
              monthlyFixedCost={businessParams.monthly_fixed_cost}
              variableCostPercentage={businessParams.variable_cost_percentage}
              sellingPrice={unitPrice}
            />
          </div>
        </Card>
      </div>
    </div>
  );
};

// Add default export for backward compatibility
export default CostAnalysisTab;
