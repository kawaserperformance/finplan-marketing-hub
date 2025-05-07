
import React, { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart } from "lucide-react";
import ROISummaryCards from './ROISummaryCards';
import ROIChartSection from './ROIChartSection';
import ROIAnalysisInsights from './ROIAnalysisInsights';
import MarketDataAlert from '../shared/MarketDataAlert';

interface MarketingROIAnalysisProps {
  budget: number;
  adCostPercentage: number;
  marketData: any;
}

const MarketingROIAnalysis: React.FC<MarketingROIAnalysisProps> = ({ 
  budget, 
  adCostPercentage,
  marketData
}) => {
  // حساب الإيرادات المتوقعة باستخدام نسبة تكلفة الإعلان
  const expectedRevenue = adCostPercentage > 0 
    ? (budget * 100) / adCostPercentage 
    : 0;
    
  // حساب العائد على الاستثمار
  const estimatedROI = budget > 0 
    ? ((expectedRevenue - budget) / budget) * 100 
    : 0;
    
  const conversionRate = 0.025; // مثال: نسبة تحويل بقيمة 2.5%
  const averageOrderValue = expectedRevenue > 0 && conversionRate > 0 
    ? expectedRevenue / (budget * conversionRate * 10) 
    : 0;
  
  // حساب الأرباح المتوقعة
  const estimatedMonthlyProfit = expectedRevenue - budget;
  
  // إعداد بيانات الملخص السنوي
  const annualSummary = useMemo(() => {
    return {
      totalBudget: budget * 12,
      totalRevenue: expectedRevenue * 12,
      totalProfit: estimatedMonthlyProfit * 12,
      annualROI: estimatedROI
    };
  }, [budget, expectedRevenue, estimatedMonthlyProfit, estimatedROI]);

  // إنشاء بيانات المخطط البياني
  const chartData = useMemo(() => {
    const data = [];
    for (let i = 1; i <= 12; i++) {
      data.push({
        month: `شهر ${i}`,
        budget: budget,
        revenue: expectedRevenue,
        profit: estimatedMonthlyProfit,
        roi: estimatedROI
      });
    }
    return data;
  }, [budget, expectedRevenue, estimatedMonthlyProfit, estimatedROI]);

  return (
    <Card className="mb-6">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center space-x-2 space-x-reverse">
          <LineChart className="h-5 w-5 text-primary" />
          <CardTitle>تحليل العائد على الاستثمار (ROI)</CardTitle>
        </div>
        <CardDescription>
          تحليل وتوقعات للعائد المتوقع من الاستثمار في التسويق
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        {marketData && <MarketDataAlert marketData={marketData} className="mb-6" />}
        
        <ROISummaryCards 
          monthlyBudget={budget}
          expectedMonthlyRevenue={expectedRevenue}
          estimatedMonthlyProfit={estimatedMonthlyProfit}
          monthlyROI={estimatedROI}
          annualSummary={annualSummary}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <ROIChartSection chartData={chartData} />
          
          <ROIAnalysisInsights
            monthlyROI={estimatedROI}
            annualSummary={annualSummary}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketingROIAnalysis;
