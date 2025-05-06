
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MarketOverviewTab, MarketAnalysisTab, MarketTrendsTab } from '../tabs';
import { MarketTrendData } from '../MarketTrends/types';

interface MarketContentProps {
  formData: any;
  updateFormField: (field: string, value: any) => void;
  marketTrendData: MarketTrendData[];
  trendLoading: boolean;
  trendError: string | null;
}

const MarketContent = ({ 
  formData, 
  updateFormField, 
  marketTrendData, 
  trendLoading,
  trendError
}: MarketContentProps) => {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="grid grid-cols-3 mb-6">
        <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
        <TabsTrigger value="analysis">تحليل متقدم</TabsTrigger>
        <TabsTrigger value="trends">الاتجاهات والتنبؤات</TabsTrigger>
      </TabsList>
      
      {/* Tab 1: Overview */}
      <TabsContent value="overview" className="space-y-6">
        <MarketOverviewTab 
          formData={formData} 
          updateFormField={updateFormField}
        />
      </TabsContent>
      
      {/* Tab 2: Advanced Analysis */}
      <TabsContent value="analysis" className="space-y-6">
        <MarketAnalysisTab />
      </TabsContent>
      
      {/* Tab 3: Trends */}
      <TabsContent value="trends" className="space-y-6">
        <MarketTrendsTab 
          marketTrendData={marketTrendData}
          trendLoading={trendLoading}
          trendError={trendError}
        />
      </TabsContent>
    </Tabs>
  );
};

export default MarketContent;
