
import React from 'react';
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
  const expectedRevenue = adCostPercentage > 0 
    ? (budget * 100) / adCostPercentage 
    : 0;
    
  const estimatedROI = budget > 0 
    ? ((expectedRevenue - budget) / budget) * 100 
    : 0;
    
  const conversionRate = 0.025; // مثال: نسبة تحويل بقيمة 2.5%
  const averageOrderValue = expectedRevenue > 0 && conversionRate > 0 
    ? expectedRevenue / (budget * conversionRate * 10) 
    : 0;
  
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
          budget={budget}
          expectedRevenue={expectedRevenue}
          roi={estimatedROI}
          conversionRate={conversionRate}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <ROIChartSection
            budget={budget}
            expectedRevenue={expectedRevenue}
            conversionRate={conversionRate}
            averageOrderValue={averageOrderValue}
          />
          
          <ROIAnalysisInsights
            budget={budget}
            expectedRevenue={expectedRevenue}
            estimatedROI={estimatedROI}
            marketSize={marketData?.market_size}
            marketShare={marketData?.market_share}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketingROIAnalysis;
