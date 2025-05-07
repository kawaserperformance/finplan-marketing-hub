
import React, { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { MarketingChannelPerformanceProps } from './types';
import { getChannelData, getTrendsData, calculateConversionRates, calculateTotalMetrics } from './helpers';
import MarketDataAlert from '../shared/MarketDataAlert';
import CompetitorInfo from '../shared/CompetitorInfo';
import MetricsCards from './MetricsCards';
import PerformanceTab from './PerformanceTab';
import CostsTab from './CostsTab';
import TrendsTab from './TrendsTab';

const MarketingChannelPerformance = ({ selectedChannels, marketData }: MarketingChannelPerformanceProps) => {
  // Prepare chart data
  const chartData = useMemo(() => selectedChannels.map(channel => getChannelData(channel)), [selectedChannels]);
  
  // Calculate conversion rates for each channel
  const conversionRates = useMemo(() => calculateConversionRates(chartData), [chartData]);

  // Calculate total metrics
  const { totalImpressions, totalClicks, totalConversions, averageConversionRate } = 
    useMemo(() => calculateTotalMetrics(chartData), [chartData]);

  // Prepare cost analysis data
  const costAnalysisData = useMemo(() => chartData.map(channel => ({
    name: channel.name,
    costPerClick: channel.costPerClick,
    costPerConversion: channel.costPerConversion,
    conversionRate: channel.conversionRate
  })), [chartData]);
  
  // Get trends data
  const trendsData = useMemo(() => getTrendsData(), []);

  if (selectedChannels.length === 0) {
    return (
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center space-x-2 space-x-reverse">
            <Activity className="h-5 w-5 text-primary" />
            <CardTitle>أداء القنوات التسويقية</CardTitle>
          </div>
          <CardDescription>
            الرجاء اختيار قنوات تسويقية لعرض إحصائيات الأداء
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="mb-6">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Activity className="h-5 w-5 text-primary" />
          <CardTitle>أداء القنوات التسويقية</CardTitle>
        </div>
        <CardDescription>
          تحليل مقارن لأداء القنوات التسويقية المختارة
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        {marketData && <MarketDataAlert marketData={marketData} title="تكامل مع بيانات السوق" className="mb-6" />}
        
        <MetricsCards 
          totalImpressions={totalImpressions}
          totalClicks={totalClicks}
          averageConversionRate={averageConversionRate}
        />
        
        <Tabs defaultValue="performance" className="mt-8">
          <TabsList className="mb-6">
            <TabsTrigger value="performance">أداء القنوات</TabsTrigger>
            <TabsTrigger value="costs">تحليل التكلفة</TabsTrigger>
            <TabsTrigger value="trends">تطور الأداء</TabsTrigger>
          </TabsList>
          
          <TabsContent value="performance" className="pt-2">
            <PerformanceTab chartData={chartData} conversionRates={conversionRates} />
          </TabsContent>
          
          <TabsContent value="costs" className="pt-2">
            <CostsTab costAnalysisData={costAnalysisData} chartData={chartData} />
          </TabsContent>
          
          <TabsContent value="trends" className="pt-2">
            <TrendsTab trendsData={trendsData} />
          </TabsContent>
        </Tabs>
        
        {marketData && <CompetitorInfo marketData={marketData} className="mt-8" />}
      </CardContent>
    </Card>
  );
};

export default MarketingChannelPerformance;
