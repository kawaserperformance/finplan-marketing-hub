
import React, { useState } from 'react';
import { useParameters } from '@/contexts/ParametersContext';
import { InvestmentReturnChart } from '@/components/Parameters/analysis/InvestmentReturnChart';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

export const ROIAnalysisTab = () => {
  const { formData } = useParameters();
  const [growthRate, setGrowthRate] = useState(5); // نسبة النمو الافتراضية 5%
  
  // حساب المقاييس الأساسية
  const unitPrice = formData.unit_direct_cost * (1 + formData.profit_margin_percentage / 100);
  const monthlyProfit = (formData.monthly_units * unitPrice) - (formData.monthly_units * formData.unit_direct_cost) - formData.monthly_fixed_cost;
  const annualProfit = monthlyProfit * 12;
  
  // العائد على الاستثمار
  const initialInvestment = formData.initial_investment || 0;
  const roi = initialInvestment > 0 ? (annualProfit / initialInvestment) * 100 : 0;
  
  // فترة استرداد رأس المال (بالشهور)
  const paybackPeriod = monthlyProfit > 0 ? initialInvestment / monthlyProfit : 0;
  
  // بيانات لمخطط العائد على الاستثمار
  const roiChartData = [];
  let accumulatedProfit = 0;
  let monthlyGrowingProfit = monthlyProfit;
  
  for (let month = 1; month <= 36; month++) {
    // حساب الربح النامي شهريًا (إذا كان معدل النمو > 0)
    if (month > 1) {
      monthlyGrowingProfit = monthlyGrowingProfit * (1 + (growthRate / 100 / 12));
    }
    
    accumulatedProfit += monthlyGrowingProfit;
    
    roiChartData.push({
      month,
      profit: accumulatedProfit,
      investment: initialInvestment
    });
  }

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
