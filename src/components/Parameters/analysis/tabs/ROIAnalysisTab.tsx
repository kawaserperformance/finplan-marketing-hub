
import React, { useState } from 'react';
import { InvestmentReturnChart } from '@/components/Parameters/analysis/InvestmentReturnChart';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { BusinessParameters } from '@/types/business';

interface ROIAnalysisTabProps {
  businessParams?: BusinessParameters;
}

export const ROIAnalysisTab: React.FC<ROIAnalysisTabProps> = ({ businessParams }) => {
  const [growthRate, setGrowthRate] = useState(5); // نسبة النمو الافتراضية 5%
  
  if (!businessParams) {
    return null;
  }
  
  // حساب المقاييس الأساسية
  const unitPrice = businessParams.unit_direct_cost * (1 + businessParams.profit_margin_percentage / 100);
  const monthlyProfit = (businessParams.monthly_units * unitPrice) - (businessParams.monthly_units * businessParams.unit_direct_cost) - businessParams.monthly_fixed_cost;
  const annualProfit = monthlyProfit * 12;
  
  // العائد على الاستثمار
  const initialInvestment = businessParams.initial_investment || 0;
  const roi = initialInvestment > 0 ? (annualProfit / initialInvestment) * 100 : 0;
  
  // فترة استرداد رأس المال (بالشهور)
  const paybackPeriod = monthlyProfit > 0 ? initialInvestment / monthlyProfit : 0;
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-4 bg-muted/10 hover:bg-muted/20 transition-colors">
          <h3 className="text-md font-medium mb-2">العائد على الاستثمار</h3>
          <p className="text-2xl font-bold text-primary">{roi.toFixed(1)}%</p>
          <p className="text-xs text-muted-foreground mt-1">
            سنوياً (بناءً على الربح الشهري الحالي)
          </p>
        </Card>
        
        <Card className="p-4 bg-muted/10 hover:bg-muted/20 transition-colors">
          <h3 className="text-md font-medium mb-2">فترة استرداد رأس المال</h3>
          <p className="text-2xl font-bold text-primary">
            {paybackPeriod > 0 ? 
              `${Math.floor(paybackPeriod)} شهر و ${Math.round((paybackPeriod % 1) * 30)} يوم` : 
              'غير محدد'}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            (بناءً على الربح الشهري الحالي)
          </p>
        </Card>
        
        <Card className="p-4 bg-muted/10 hover:bg-muted/20 transition-colors">
          <h3 className="text-md font-medium mb-2">الاستثمار الأولي</h3>
          <p className="text-2xl font-bold text-primary">{initialInvestment.toFixed(2)} ريال</p>
          <p className="text-xs text-muted-foreground mt-1">
            {initialInvestment > 0 ? 
              `الربح الشهري: ${monthlyProfit.toFixed(2)} ريال` : 
              'أدخل قيمة الاستثمار الأولي لحساب العائد'}
          </p>
        </Card>
      </div>
      
      <Card className="p-6">
        <div className="mb-6">
          <Label htmlFor="growthRate" className="mb-2 block">معدل نمو الأرباح السنوي ({growthRate}%)</Label>
          <Slider
            id="growthRate"
            min={0}
            max={50}
            step={0.5}
            value={[growthRate]}
            onValueChange={(values) => setGrowthRate(values[0])}
            className="mb-2"
          />
          <p className="text-xs text-muted-foreground">
            قم بتعديل معدل النمو لمشاهدة تأثيره على فترة استرداد رأس المال
          </p>
        </div>
        
        <div className="h-[350px]">
          <InvestmentReturnChart
            initialInvestment={initialInvestment}
            monthlyProfit={monthlyProfit}
            investmentReturn={paybackPeriod / 12}
          />
        </div>
      </Card>
      
      <Card className="p-6 bg-muted/10">
        <h3 className="text-lg font-medium mb-4">ملخص العائد على الاستثمار</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">الربح الشهري:</p>
            <p className="text-xl font-bold">{monthlyProfit.toFixed(2)} ريال</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">الربح السنوي:</p>
            <p className="text-xl font-bold">{annualProfit.toFixed(2)} ريال</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">معدل النمو السنوي:</p>
            <p className="text-xl font-bold">{growthRate}%</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">فترة الاسترداد مع النمو:</p>
            <p className="text-xl font-bold">
              {paybackPeriod > 0 ? 
                `${(paybackPeriod / (1 + growthRate/100)).toFixed(1)} شهر` : 
                'غير محدد'}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

// Add default export for backward compatibility
export default ROIAnalysisTab;
