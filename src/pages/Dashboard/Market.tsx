
import { useState } from 'react';
import { useMarketInfo } from '@/hooks/useMarketInfo';
import { useMarketTrends } from '@/hooks/useMarketTrends';

// Import market components
import MarketBusinessSelector from '@/components/Market/MarketBusinessSelector';
import { 
  MarketHeader, 
  MarketLoadingState, 
  MarketContent,
  MarketActionButtons
} from '@/components/Market/layout';

const Market = () => {
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  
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

  return (
    <div className="space-y-6">
      <MarketHeader />

      <MarketBusinessSelector
        selectedBusinessId={selectedBusinessId}
        setSelectedBusinessId={setSelectedBusinessId}
        loading={marketInfoLoading}
      />

      {selectedBusinessId && (
        <MarketLoadingState loading={marketInfoLoading}>
          <MarketContent 
            formData={formData}
            updateFormField={updateFormField}
            marketTrendData={marketTrendData}
            trendLoading={trendLoading}
            trendError={trendError}
          />

          <MarketActionButtons 
            saving={saving}
            handleSave={handleSave}
            refetchTrends={refetchTrends}
            trendLoading={trendLoading}
          />
        </MarketLoadingState>
      )}
    </div>
  );
};

export default Market;
