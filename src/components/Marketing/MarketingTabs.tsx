
import React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { LineChart, PieChart, BarChart2, Target, Users, Activity, Lightbulb, TrendingUp, Briefcase } from "lucide-react";
import MarketingStrategySection from './MarketingStrategySection';
import MarketingChannelPerformance from './MarketingChannelPerformance';
import MarketingROIAnalysis from './ROIAnalysis/MarketROIAnalysis';
import MarketingStrategyComparison from './MarketingStrategyComparison';
import MarketingCostManager from './MarketingCostManager';
import MarketingEducationalTips from './MarketingEducationalTips';
import MarketCompetitorAnalysis from './MarketCompetitorAnalysis';
import MarketingFinancialIntegration from './MarketingFinancialIntegration';
import { MarketingFormData } from '@/types/marketing';
import { MarketingCost } from '@/types/marketing';

interface MarketingTabsProps {
  formData: MarketingFormData;
  saving: boolean;
  marketingCosts: MarketingCost[];
  updateFormData: (field: keyof MarketingFormData, value: any) => void;
  handleChannelToggle: (channelId: string) => void;
  updateFunnelPercentage: (stage: string, value: number) => void;
  handleSaveStrategy: () => Promise<boolean>;
  handleAddCost: (costData: Omit<MarketingCost, 'id' | 'business_id' | 'created_at' | 'updated_at'>) => Promise<boolean>;
  handleUpdateCost: (id: string, costData: Omit<MarketingCost, 'id' | 'business_id' | 'created_at' | 'updated_at'>) => Promise<boolean>;
  handleDeleteCost: (id: string) => Promise<void>;
  marketData: any;
  calculateMarketShareImpact: () => { current: number; expected: number; competitors: number };
}

const MarketingTabs = ({
  formData,
  saving,
  marketingCosts,
  updateFormData,
  handleChannelToggle,
  updateFunnelPercentage,
  handleSaveStrategy,
  handleAddCost,
  handleUpdateCost,
  handleDeleteCost,
  marketData,
  calculateMarketShareImpact
}: MarketingTabsProps) => {
  return (
    <Tabs defaultValue="strategy" className="w-full mt-6">
      <div className="bg-card p-1 rounded-lg shadow-sm mb-6 border">
        <TabsList className="w-full h-auto bg-transparent grid grid-cols-3 md:grid-cols-7 gap-1">
          <TabsTrigger value="strategy" className="flex items-center gap-2 py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            <Target className="h-4 w-4" />
            <span className="hidden md:inline">الاستراتيجية</span>
          </TabsTrigger>
          <TabsTrigger value="channels" className="flex items-center gap-2 py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            <BarChart2 className="h-4 w-4" />
            <span className="hidden md:inline">أداء القنوات</span>
          </TabsTrigger>
          <TabsTrigger value="roi" className="flex items-center gap-2 py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            <LineChart className="h-4 w-4" />
            <span className="hidden md:inline">تحليل العائد</span>
          </TabsTrigger>
          <TabsTrigger value="costs" className="flex items-center gap-2 py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            <PieChart className="h-4 w-4" />
            <span className="hidden md:inline">التكاليف</span>
          </TabsTrigger>
          <TabsTrigger value="market" className="flex items-center gap-2 py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            <Users className="h-4 w-4" />
            <span className="hidden md:inline">المنافسين</span>
          </TabsTrigger>
          <TabsTrigger value="financial" className="flex items-center gap-2 py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            <TrendingUp className="h-4 w-4" />
            <span className="hidden md:inline">التوقعات</span>
          </TabsTrigger>
          <TabsTrigger value="education" className="flex items-center gap-2 py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            <Lightbulb className="h-4 w-4" />
            <span className="hidden md:inline">نصائح</span>
          </TabsTrigger>
        </TabsList>
      </div>
      
      <TabsContent value="strategy" className="space-y-6 animate-fade-in">
        <MarketingStrategySection
          formData={formData}
          saving={saving}
          updateFormData={updateFormData}
          handleChannelToggle={handleChannelToggle}
          updateFunnelPercentage={updateFunnelPercentage}
          handleSaveStrategy={handleSaveStrategy}
          marketData={marketData}
        />
        <MarketingStrategyComparison currentStrategy={formData} />
      </TabsContent>
      
      <TabsContent value="channels" className="space-y-6 animate-fade-in">
        <MarketingChannelPerformance 
          selectedChannels={formData.channels}
          marketData={marketData}
        />
      </TabsContent>
      
      <TabsContent value="roi" className="space-y-6 animate-fade-in">
        <MarketingROIAnalysis 
          budget={formData.budget} 
          adCostPercentage={formData.ad_cost_percentage} 
          marketData={marketData}
        />
      </TabsContent>
      
      <TabsContent value="costs" className="space-y-6 animate-fade-in">
        <MarketingCostManager 
          marketingCosts={marketingCosts}
          handleAddCost={handleAddCost}
          handleUpdateCost={handleUpdateCost}
          handleDeleteCost={handleDeleteCost}
          tofuPercentage={formData.tofu_percentage}
          mofuPercentage={formData.mofu_percentage}
          bofuPercentage={formData.bofu_percentage}
        />
      </TabsContent>
      
      <TabsContent value="market" className="space-y-6 animate-fade-in">
        <MarketCompetitorAnalysis 
          marketData={marketData} 
          marketingBudget={formData.budget}
          marketShareImpact={calculateMarketShareImpact()}
        />
      </TabsContent>
      
      <TabsContent value="financial" className="space-y-6 animate-fade-in">
        <MarketingFinancialIntegration 
          marketingData={formData}
          marketData={marketData}
          expectedRevenue={formData.ad_cost_percentage > 0 
            ? (formData.budget * 100) / formData.ad_cost_percentage 
            : 0}
        />
      </TabsContent>
      
      <TabsContent value="education" className="space-y-6 animate-fade-in">
        <MarketingEducationalTips />
      </TabsContent>
    </Tabs>
  );
};

export default MarketingTabs;
