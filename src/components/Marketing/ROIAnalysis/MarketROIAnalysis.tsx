
import React, { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart } from "lucide-react";

// Fix import paths by removing the "./ROIAnalysis/" prefix since we're already in that folder
import ROIChartSection from './ROIChartSection';
import ROISummaryCards from './ROISummaryCards';
import ROIAnalysisInsights from './ROIAnalysisInsights';
import MarketDataAlert from './MarketDataAlert';

interface MarketingROIAnalysisProps {
  budget: number;
  adCostPercentage: number;
  marketData?: any;  // Making marketData optional with the ? operator
}

const MarketingROIAnalysis = ({ budget, adCostPercentage, marketData }: MarketingROIAnalysisProps) => {
  // حساب الإيرادات المتوقعة وتقدير الربح
  const expectedMonthlyRevenue = adCostPercentage > 0 ? (budget * 100) / adCostPercentage : 0;
  const estimatedMonthlyProfit = expectedMonthlyRevenue * 0.2; // تقدير بنسبة 20% كهامش ربح
  const monthlyROI = budget > 0 ? ((estimatedMonthlyProfit / budget) - 1) * 100 : 0;
  
  // إنشاء بيانات الرسم البياني
  const chartData = useMemo(() => {
    const data = [];
    for (let month = 1; month <= 12; month++) {
      // افتراض نمو بسيط للإيرادات والأرباح مع مرور الوقت (5% شهريًا)
      const growthFactor = 1 + (0.05 * (month - 1));
      const monthlyBudgetAdjusted = budget * growthFactor;
      const monthlyRevenueAdjusted = expectedMonthlyRevenue * growthFactor;
      const monthlyProfitAdjusted = estimatedMonthlyProfit * growthFactor;
      const roiAdjusted = monthlyBudgetAdjusted > 0 ? ((monthlyProfitAdjusted / monthlyBudgetAdjusted) - 1) * 100 : 0;
      
      data.push({
        month: `شهر ${month}`,
        budget: monthlyBudgetAdjusted,
        revenue: monthlyRevenueAdjusted,
        profit: monthlyProfitAdjusted,
        roi: roiAdjusted
      });
    }
    return data;
  }, [budget, expectedMonthlyRevenue, estimatedMonthlyProfit]);
  
  // حساب إجمالي التوقعات السنوية
  const annualSummary = useMemo(() => {
    const totalBudget = chartData.reduce((sum, item) => sum + item.budget, 0);
    const totalRevenue = chartData.reduce((sum, item) => sum + item.revenue, 0);
    const totalProfit = chartData.reduce((sum, item) => sum + item.profit, 0);
    const annualROI = totalBudget > 0 ? ((totalProfit / totalBudget) - 1) * 100 : 0;
    
    return {
      totalBudget,
      totalRevenue,
      totalProfit,
      annualROI
    };
  }, [chartData]);

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <LineChart className="h-5 w-5 text-primary" />
          <CardTitle>تحليل العائد على الاستثمار التسويقي</CardTitle>
        </div>
        <CardDescription>
          توقعات العائد على الاستثمار لميزانية التسويق الخاصة بك على مدار 12 شهر
        </CardDescription>
      </CardHeader>
      <CardContent>
        {marketData && <MarketDataAlert marketData={marketData} />}
        
        <ROISummaryCards 
          monthlyBudget={budget}
          expectedMonthlyRevenue={expectedMonthlyRevenue}
          estimatedMonthlyProfit={estimatedMonthlyProfit}
          monthlyROI={monthlyROI}
          annualSummary={annualSummary}
        />
        
        <ROIChartSection chartData={chartData} />
        
        <ROIAnalysisInsights 
          monthlyROI={monthlyROI}
          annualSummary={annualSummary}
        />
      </CardContent>
    </Card>
  );
};

export default MarketingROIAnalysis;
