
import { useState, useEffect } from 'react';
import { useMarketingStrategy } from '@/hooks/useMarketingStrategy';
import MarketingStats from '@/components/Marketing/MarketingStats';
import MarketingStrategySection from '@/components/Marketing/MarketingStrategySection';
import MarketingCostManager from '@/components/Marketing/MarketingCostManager';
import MarketingLoading from '@/components/Marketing/MarketingLoading';

interface MarketingContentProps {
  selectedBusinessId: string;
}

const MarketingContent = ({ selectedBusinessId }: MarketingContentProps) => {
  const {
    loading,
    saving,
    marketingCosts,
    formData,
    handleSaveStrategy,
    handleAddCost,
    handleUpdateCost,
    handleDeleteCost,
    updateFormData,
    handleChannelToggle,
    updateFunnelPercentage,
  } = useMarketingStrategy(selectedBusinessId);

  // حساب إجمالي التكاليف التسويقية
  const calculateTotalMarketingCosts = () => {
    return marketingCosts.reduce((acc, cost) => acc + cost.cost, 0);
  };
  
  // حساب الإيرادات المتوقعة
  const calculateExpectedRevenue = () => {
    return formData.ad_cost_percentage > 0 
      ? (formData.budget * 100) / formData.ad_cost_percentage 
      : 0;
  };

  if (loading) {
    return <MarketingLoading />;
  }

  return (
    <>
      {/* إحصائيات التسويق */}
      <MarketingStats 
        totalBudget={formData.budget}
        costsTotal={calculateTotalMarketingCosts()}
        adCostPercentage={formData.ad_cost_percentage}
        expectedRevenue={calculateExpectedRevenue()}
      />
      
      <MarketingStrategySection 
        formData={formData}
        saving={saving}
        updateFormData={updateFormData}
        handleChannelToggle={handleChannelToggle}
        updateFunnelPercentage={updateFunnelPercentage}
        handleSaveStrategy={handleSaveStrategy}
      />
      
      <MarketingCostManager 
        marketingCosts={marketingCosts}
        handleAddCost={handleAddCost}
        handleUpdateCost={handleUpdateCost}
        handleDeleteCost={handleDeleteCost}
        tofuPercentage={formData.tofu_percentage}
        mofuPercentage={formData.mofu_percentage}
        bofuPercentage={formData.bofu_percentage}
      />
    </>
  );
};

export default MarketingContent;
