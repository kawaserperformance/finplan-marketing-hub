
import React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { LineChart, PieChart, BarChart2, Target, Users, Activity, Lightbulb } from "lucide-react";
import MarketingStrategySection from './MarketingStrategySection';
import MarketingChannelPerformance from './MarketingChannelPerformance';
import MarketingROIAnalysis from './MarketingROIAnalysis';
import MarketingStrategyComparison from './MarketingStrategyComparison';
import MarketingCostManager from './MarketingCostManager';
import MarketingEducationalTips from './MarketingEducationalTips';
import { MarketingFormData } from '@/types/marketing';
import { MarketingCost } from './MarketingCostsList';

interface MarketingTabsProps {
  formData: MarketingFormData;
  saving: boolean;
  marketingCosts: MarketingCost[];
  updateFormData: (field: keyof MarketingFormData, value: any) => void;
  handleChannelToggle: (channelId: string) => void;
  updateFunnelPercentage: (stage: string, value: number) => void;
  handleSaveStrategy: () => Promise<boolean>;
  handleAddCost: (costData: Omit<MarketingCost, 'id' | 'business_id'>) => Promise<boolean>;
  handleUpdateCost: (id: string, costData: Omit<MarketingCost, 'id' | 'business_id'>) => Promise<boolean>;
  handleDeleteCost: (id: string) => Promise<void>;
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
  handleDeleteCost
}: MarketingTabsProps) => {
  return (
    <Tabs defaultValue="strategy" className="w-full mt-6">
      <TabsList className="grid grid-cols-3 md:grid-cols-5 mb-6">
        <TabsTrigger value="strategy" className="flex items-center gap-2">
          <Target className="h-4 w-4" />
          <span className="hidden md:inline">الاستراتيجية</span>
        </TabsTrigger>
        <TabsTrigger value="channels" className="flex items-center gap-2">
          <BarChart2 className="h-4 w-4" />
          <span className="hidden md:inline">أداء القنوات</span>
        </TabsTrigger>
        <TabsTrigger value="roi" className="flex items-center gap-2">
          <LineChart className="h-4 w-4" />
          <span className="hidden md:inline">تحليل العائد</span>
        </TabsTrigger>
        <TabsTrigger value="costs" className="flex items-center gap-2">
          <PieChart className="h-4 w-4" />
          <span className="hidden md:inline">التكاليف</span>
        </TabsTrigger>
        <TabsTrigger value="education" className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4" />
          <span className="hidden md:inline">نصائح</span>
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="strategy" className="space-y-6 animate-fade-in">
        <MarketingStrategySection
          formData={formData}
          saving={saving}
          updateFormData={updateFormData}
          handleChannelToggle={handleChannelToggle}
          updateFunnelPercentage={updateFunnelPercentage}
          handleSaveStrategy={handleSaveStrategy}
        />
        <MarketingStrategyComparison currentStrategy={formData} />
      </TabsContent>
      
      <TabsContent value="channels" className="space-y-6 animate-fade-in">
        <MarketingChannelPerformance selectedChannels={formData.channels} />
      </TabsContent>
      
      <TabsContent value="roi" className="space-y-6 animate-fade-in">
        <MarketingROIAnalysis 
          budget={formData.budget} 
          adCostPercentage={formData.ad_cost_percentage} 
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
      
      <TabsContent value="education" className="space-y-6 animate-fade-in">
        <MarketingEducationalTips />
      </TabsContent>
    </Tabs>
  );
};

export default MarketingTabs;
