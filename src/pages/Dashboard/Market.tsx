
import { useState, useEffect } from 'react';
import { useMarketInfo } from '@/hooks/useMarketInfo';
import { useMarketTrends } from '@/hooks/useMarketTrends';
import { useCompetitors } from '@/hooks/useCompetitors';
import { useMarketSegments } from '@/hooks/useMarketSegments';
import { toast } from 'sonner';

// Import market components
import MarketBusinessSelector from '@/components/Market/MarketBusinessSelector';
import { 
  MarketHeader, 
  MarketLoadingState, 
  MarketContent,
  MarketActionButtons
} from '@/components/Market/layout';
import { supabase } from '@/integrations/supabase/client';

const Market = () => {
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [businessName, setBusinessName] = useState<string>('');
  
  const { 
    loading: marketInfoLoading, 
    saving, 
    formData, 
    updateFormField, 
    handleSave 
  } = useMarketInfo({ businessId: selectedBusinessId });
  
  const {
    marketTrendData,
    isLoading: trendLoading,
    error: trendError,
    refetch: refetchTrends
  } = useMarketTrends({ businessId: selectedBusinessId });

  const {
    competitors,
    loading: competitorsLoading,
    saving: competitorsSaving,
    saveCompetitor,
    deleteCompetitor,
    isYourBusiness
  } = useCompetitors({ businessId: selectedBusinessId });

  const {
    segments,
    loading: segmentsLoading,
    saving: segmentsSaving,
    saveSegment,
    deleteSegment,
    getSegmentsByType
  } = useMarketSegments({ businessId: selectedBusinessId });

  // Fetch business name when business ID changes
  useEffect(() => {
    const fetchBusinessName = async () => {
      if (!selectedBusinessId) {
        setBusinessName('');
        return;
      }

      try {
        const { data, error } = await supabase
          .from('business_info')
          .select('name')
          .eq('id', selectedBusinessId)
          .single();

        if (error) throw error;
        
        if (data && data.name) {
          setBusinessName(data.name);
        }
      } catch (error) {
        console.error('Error fetching business name:', error);
      }
    };

    fetchBusinessName();
  }, [selectedBusinessId]);

  // Prepare data for components
  const marketAnalysisData = {
    competitors,
    segments,
    businessName
  };

  // Handle market data saves
  const handleSaveMarketData = async () => {
    await handleSave();
    toast.success('تم حفظ جميع بيانات السوق بنجاح');
  };

  // Loading state when no business selected yet
  if (!selectedBusinessId) {
    return (
      <div className="space-y-6">
        <MarketHeader />

        <MarketBusinessSelector
          selectedBusinessId={selectedBusinessId}
          setSelectedBusinessId={setSelectedBusinessId}
          loading={marketInfoLoading}
        />
      </div>
    );
  }

  const isLoading = marketInfoLoading || competitorsLoading || segmentsLoading;
  const isSaving = saving || competitorsSaving || segmentsSaving;

  return (
    <div className="space-y-6">
      <MarketHeader />

      <MarketBusinessSelector
        selectedBusinessId={selectedBusinessId}
        setSelectedBusinessId={setSelectedBusinessId}
        loading={isLoading}
      />

      {selectedBusinessId && (
        <MarketLoadingState loading={isLoading}>
          <MarketContent 
            formData={formData}
            updateFormField={updateFormField}
            marketTrendData={marketTrendData}
            trendLoading={trendLoading}
            trendError={trendError}
            marketAnalysisData={marketAnalysisData}
            onSaveCompetitor={saveCompetitor}
            onDeleteCompetitor={deleteCompetitor}
            isYourBusiness={isYourBusiness}
            onSaveSegment={saveSegment}
            onDeleteSegment={deleteSegment}
            segmentsLoading={segmentsLoading}
            businessName={businessName}
          />

          <MarketActionButtons 
            saving={isSaving}
            handleSave={handleSaveMarketData}
            refetchTrends={refetchTrends}
            trendLoading={trendLoading}
          />
        </MarketLoadingState>
      )}
    </div>
  );
};

export default Market;
