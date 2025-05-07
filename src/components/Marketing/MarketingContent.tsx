
import React, { useState } from 'react';
import { MarketingForm } from './MarketingForm';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useMarketingStrategy } from '@/hooks/useMarketingStrategy';
import { useMarketInfo } from '@/hooks/useMarketInfo';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import MarketingROIAnalysis from './ROIAnalysis/MarketROIAnalysis';
import MarketingChannelPerformance from './ChannelPerformance';
import MarketingChannelSelector from './MarketingChannelSelector';
import { TrendingUp } from 'lucide-react';

interface MarketingContentProps {
  selectedBusinessId: string;
}

const MarketingContent = ({ selectedBusinessId }: MarketingContentProps) => {
  const {
    loading,
    saving,
    formData,
    marketingCosts,
    handleSaveStrategy,
    handleAddCost,
    handleUpdateCost,
    handleDeleteCost,
    updateFormData,
    handleChannelToggle,
  } = useMarketingStrategy(selectedBusinessId);
  
  const { formData: marketData } = useMarketInfo({ businessId: selectedBusinessId });
  
  const [showSuccess, setShowSuccess] = useState(false);
  
  const handleSave = async () => {
    const success = await handleSaveStrategy();
    if (success) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };
  
  if (loading) {
    return (
      <Card>
        <CardContent className="flex justify-center items-center h-36 p-6">
          <LoadingSpinner size="medium" />
        </CardContent>
      </Card>
    );
  }
  
  return (
    <div className="space-y-6">
      <MarketingForm
        budget={formData.budget}
        adCostPercentage={formData.ad_cost_percentage}
        onBudgetChange={(value) => updateFormData('budget', value)}
        onAdCostPercentageChange={(value) => updateFormData('ad_cost_percentage', value)}
        onSave={handleSave}
        saving={saving}
        showSuccess={showSuccess}
      />
      
      <Card className="overflow-hidden border border-border shadow-sm">
        <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
          <div className="flex items-center space-x-2 space-x-reverse">
            <TrendingUp className="h-5 w-5 text-primary" />
            <CardTitle>القنوات التسويقية</CardTitle>
          </div>
          <CardDescription>
            اختر القنوات التسويقية التي ستستخدمها في حملتك الإعلانية
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <MarketingChannelSelector
            selectedChannels={formData.channels}
            onChannelToggle={handleChannelToggle}
          />
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 gap-6">
        <MarketingChannelPerformance 
          selectedChannels={formData.channels}
          marketData={marketData}
        />
        
        <MarketingROIAnalysis 
          budget={formData.budget} 
          adCostPercentage={formData.ad_cost_percentage}
          marketData={marketData}
        />
      </div>
    </div>
  );
};

export default MarketingContent;
