
import { useState, useEffect } from 'react';
import { useMarketingStrategy } from '@/hooks/useMarketingStrategy';
import { useBusinesses } from '@/hooks/useBusinesses';
import { useMarketInfo } from '@/hooks/useMarketInfo';
import MarketingStats from '@/components/Marketing/MarketingStats';
import MarketingLoading from '@/components/Marketing/MarketingLoading';
import MarketingExportOptions from '@/components/Marketing/MarketingExportOptions';
import MarketingTabs from '@/components/Marketing/MarketingTabs';
import { toast } from 'sonner';

interface MarketingContentProps {
  selectedBusinessId: string;
}

const MarketingContent = ({ selectedBusinessId }: MarketingContentProps) => {
  const { businesses } = useBusinesses();
  const selectedBusiness = businesses.find(b => b.id === selectedBusinessId);
  
  // استدعاء معلومات السوق لربطها مع استراتيجيات التسويق
  const { loading: loadingMarketInfo, formData: marketData } = useMarketInfo({ businessId: selectedBusinessId });
  
  const {
    loading: loadingMarketing,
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

  // إظهار تحميل الصفحة إذا كان أي من البيانات قيد التحميل
  if (loadingMarketing || loadingMarketInfo) {
    return <MarketingLoading />;
  }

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

  // حساب الحصة السوقية المتوقعة بناءً على نفقات التسويق
  const calculateMarketShareImpact = () => {
    const currentMarketShare = marketData.market_share || 0;
    const marketSize = marketData.market_size || 1;
    
    // حساب التأثير المتوقع على الحصة السوقية (تقدير تقريبي)
    const marketingIntensity = formData.budget / (marketSize * 0.01); // نسبة كثافة التسويق
    const expectedGrowth = marketingIntensity * 0.05; // نمو متوقع بنسبة 5% لكل زيادة بنسبة 1% في كثافة التسويق
    
    return {
      current: currentMarketShare,
      expected: Math.min(currentMarketShare * (1 + expectedGrowth), 100),
      competitors: 100 - currentMarketShare
    };
  };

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
        marketData={marketData}
        calculateMarketShareImpact={calculateMarketShareImpact}
      />
      
      {/* خيارات التصدير والطباعة */}
      <MarketingExportOptions businessName={selectedBusiness?.name} />
    </div>
  );
};

export default MarketingContent;
