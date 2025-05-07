
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MarketOverviewTab, MarketAnalysisTab, MarketTrendsTab } from '../tabs';
import { MarketTrendData } from '../MarketTrends/types';
import { Competitor } from '../CompetitorsMatrix';
import { MarketSegment } from "@/hooks/useMarketSegments";

interface MarketAnalysisData {
  competitors: Competitor[];
  segments: MarketSegment[];
  businessName?: string;
}

interface MarketContentProps {
  formData: any;
  updateFormField: (field: string, value: any) => void;
  marketTrendData: MarketTrendData[];
  trendLoading: boolean;
  trendError: string | null;
  marketAnalysisData?: MarketAnalysisData;
  onSaveCompetitor?: (competitor: Competitor) => void;
  onDeleteCompetitor?: (id: string) => void;
  isYourBusiness?: (competitor: Competitor) => boolean;
  onSaveSegment?: (segment: MarketSegment) => Promise<boolean>;
  onDeleteSegment?: (id: string) => Promise<boolean>;
  segmentsLoading?: boolean;
  businessName?: string;
}

const MarketContent = ({ 
  formData, 
  updateFormField, 
  marketTrendData, 
  trendLoading,
  trendError,
  marketAnalysisData,
  onSaveCompetitor,
  onDeleteCompetitor,
  isYourBusiness,
  onSaveSegment,
  onDeleteSegment,
  segmentsLoading,
  businessName = "نشاطي التجاري"
}: MarketContentProps) => {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="grid grid-cols-3 mb-6 bg-muted/40 p-1 rounded-lg">
        <TabsTrigger 
          value="overview" 
          className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
        >
          نظرة عامة
        </TabsTrigger>
        <TabsTrigger 
          value="analysis"
          className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
        >
          تحليل متقدم
        </TabsTrigger>
        <TabsTrigger 
          value="trends"
          className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
        >
          الاتجاهات والتنبؤات
        </TabsTrigger>
      </TabsList>
      
      {/* Tab 1: Overview */}
      <TabsContent value="overview" className="space-y-6 animate-fade-in">
        <MarketOverviewTab 
          formData={formData} 
          updateFormField={updateFormField}
        />
      </TabsContent>
      
      {/* Tab 2: Advanced Analysis */}
      <TabsContent value="analysis" className="space-y-6 animate-fade-in">
        <MarketAnalysisTab 
          competitors={marketAnalysisData?.competitors || []}
          onSaveCompetitor={onSaveCompetitor}
          onDeleteCompetitor={onDeleteCompetitor}
          isYourBusiness={isYourBusiness}
          segments={marketAnalysisData?.segments || []}
          onSaveSegment={onSaveSegment}
          onDeleteSegment={onDeleteSegment}
          segmentsLoading={segmentsLoading}
          businessName={businessName}
        />
      </TabsContent>
      
      {/* Tab 3: Trends */}
      <TabsContent value="trends" className="space-y-6 animate-fade-in">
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
