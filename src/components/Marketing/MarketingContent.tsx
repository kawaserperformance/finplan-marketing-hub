
import { useState, useEffect } from 'react';
import { useMarketingStrategy } from '@/hooks/useMarketingStrategy';
import { useBusinesses } from '@/hooks/useBusinesses';
import MarketingStats from '@/components/Marketing/MarketingStats';
import MarketingStrategySection from '@/components/Marketing/MarketingStrategySection';
import MarketingCostManager from '@/components/Marketing/MarketingCostManager';
import MarketingLoading from '@/components/Marketing/MarketingLoading';
import MarketingChannelPerformance from '@/components/Marketing/MarketingChannelPerformance';
import MarketingStrategyComparison from '@/components/Marketing/MarketingStrategyComparison';
import MarketingEducationalTips from '@/components/Marketing/MarketingEducationalTips';
import MarketingROIAnalysis from '@/components/Marketing/MarketingROIAnalysis';
import MarketingExportOptions from '@/components/Marketing/MarketingExportOptions';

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
      
      {/* إضافة جديدة: أداء القنوات التسويقية */}
      <MarketingChannelPerformance selectedChannels={formData.channels} />
      
      {/* إضافة جديدة: تحليل العائد على الاستثمار */}
      <MarketingROIAnalysis 
        budget={formData.budget} 
        adCostPercentage={formData.ad_cost_percentage} 
      />
      
      {/* إضافة جديدة: مقارنة استراتيجيات التسويق */}
      <MarketingStrategyComparison currentStrategy={formData} />
      
      {/* مدير تكاليف التسويق */}
      <MarketingCostManager 
        marketingCosts={marketingCosts}
        handleAddCost={handleAddCost}
        handleUpdateCost={handleUpdateCost}
        handleDeleteCost={handleDeleteCost}
        tofuPercentage={formData.tofu_percentage}
        mofuPercentage={formData.mofu_percentage}
        bofuPercentage={formData.bofu_percentage}
      />
      
      {/* إضافة جديدة: نصائح تعليمية للتسويق */}
      <MarketingEducationalTips />
      
      {/* إضافة جديدة: خيارات التصدير والطباعة */}
      <MarketingExportOptions businessName={selectedBusiness?.name} />
    </>
  );
};

export default MarketingContent;
