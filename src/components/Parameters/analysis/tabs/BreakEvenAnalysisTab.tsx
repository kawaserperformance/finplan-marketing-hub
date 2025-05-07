
import React, { useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { BreakEvenChart } from '@/components/Parameters/analysis/BreakEvenChart';
import { DerivedParameters } from '@/components/Parameters/analysis/DerivedParameters';
import { BusinessParameters } from '@/types/business';

interface BreakEvenAnalysisTabProps {
  businessParams?: BusinessParameters;
}

export const BreakEvenAnalysisTab: React.FC<BreakEvenAnalysisTabProps> = ({ businessParams }) => {
  // استخدام useMemo لحساب المقاييس المشتقة لتجنب إعادة الحساب عند إعادة الرندر
  const {
    unitPrice,
    breakEvenUnits,
    breakEvenRevenue,
    monthlySales,
    monthlyDirectCosts,
    profitMarginPercentage,
    derivedMetrics
  } = useMemo(() => {
    if (!businessParams) {
      return {
        unitPrice: 0,
        breakEvenUnits: 0,
        breakEvenRevenue: 0,
        monthlySales: 0,
        monthlyDirectCosts: 0,
        profitMarginPercentage: "0",
        derivedMetrics: {
          monthlySales: 0,
          monthlyDirectCosts: 0,
          profitMarginPercentage: "0"
        }
      };
    }
    
    const unitPrice = businessParams.unit_direct_cost * (1 + businessParams.profit_margin_percentage / 100);
    const breakEvenUnits = businessParams.monthly_fixed_cost / (unitPrice - businessParams.unit_direct_cost);
    const breakEvenRevenue = breakEvenUnits * unitPrice;
    
    // حساب المقاييس الإضافية للعرض
    const monthlySales = businessParams.monthly_units * unitPrice;
    const monthlyDirectCosts = businessParams.monthly_units * businessParams.unit_direct_cost;
    const profitMarginPercentage = businessParams.profit_margin_percentage.toFixed(1);
    
    const derivedMetrics = {
      monthlySales,
      monthlyDirectCosts,
      profitMarginPercentage
    };

    return {
      unitPrice,
      breakEvenUnits,
      breakEvenRevenue,
      monthlySales,
      monthlyDirectCosts,
      profitMarginPercentage,
      derivedMetrics
    };
  }, [businessParams]);
  
  if (!businessParams) {
    return null;
  }
  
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
              <p className="text-xl font-bold text-primary">{(unitPrice - businessParams.unit_direct_cost).toFixed(2)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">نسبة المساهمة:</p>
              <p className="text-xl font-bold text-primary">{((unitPrice - businessParams.unit_direct_cost) / unitPrice * 100).toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">الوحدات الشهرية الحالية:</p>
              <p className="text-xl font-bold text-primary">{businessParams.monthly_units} وحدة</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-4">
        <h3 className="text-lg font-medium mb-4">رسم بياني لنقطة التعادل</h3>
        <div className="h-[350px]">
          <BreakEvenChart 
            breakEvenPoint={breakEvenUnits}
            monthlyUnits={businessParams.monthly_units}
            sellingPrice={unitPrice}
            unitDirectCost={businessParams.unit_direct_cost}
            fixedCost={businessParams.monthly_fixed_cost}
          />
        </div>
      </Card>

      <DerivedParameters derivedMetrics={derivedMetrics} />
    </div>
  );
};

// Add default export for backward compatibility
export default BreakEvenAnalysisTab;
