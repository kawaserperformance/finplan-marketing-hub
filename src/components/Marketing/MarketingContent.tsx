
import { useState, useEffect } from 'react';
import { useMarketingStrategy } from '@/hooks/useMarketingStrategy';
import { useBusinesses } from '@/hooks/useBusinesses';
import MarketingStats from '@/components/Marketing/MarketingStats';
import MarketingLoading from '@/components/Marketing/MarketingLoading';
import MarketingExportOptions from '@/components/Marketing/MarketingExportOptions';
import MarketingTabs from '@/components/Marketing/MarketingTabs';

interface MarketingContentProps {
  selectedBusinessId: string;
}

const MarketingContent = ({ selectedBusinessId }: MarketingContentProps) => {
  const { businesses } = useBusinesses();
  const selectedBusiness = businesses.find(b => b.id === selectedBusinessId);
  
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
    <div className="space-y-6">
      {/* إحصائيات التسويق */}
      <MarketingStats 
        totalBudget={formData.budget}
        costsTotal={calculateTotalMarketingCosts()}
        adCostPercentage={formData.ad_cost_percentage}
        expectedRevenue={calculateExpectedRevenue()}
      />
      
      {/* علامات تبويب إدارة التسويق */}
      <MarketingTabs 
        formData={formData}
        saving={saving}
        marketingCosts={marketingCosts}
        updateFormData={updateFormData}
        handleChannelToggle={handleChannelToggle}
        updateFunnelPercentage={updateFunnelPercentage}
        handleSaveStrategy={handleSaveStrategy}
        handleAddCost={handleAddCost}
        handleUpdateCost={handleUpdateCost}
        handleDeleteCost={handleDeleteCost}
      />
      
      {/* خيارات التصدير والطباعة */}
      <MarketingExportOptions businessName={selectedBusiness?.name} />
    </div>
  );
};

export default MarketingContent;
