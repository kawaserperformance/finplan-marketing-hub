
import React from "react";
import { ErrorMessage } from '@/components/shared/LoadingStates';
import MarketTrendChart from '../MarketTrendChart';
import { MarketTrendData } from '../MarketTrends/types';

interface MarketTrendsTabProps {
  marketTrendData: MarketTrendData[];
  trendLoading: boolean;
  trendError: string | null;
}

const MarketTrendsTab = ({
  marketTrendData,
  trendLoading,
  trendError
}: MarketTrendsTabProps) => {
  return (
    <div className="grid gap-6">
      {trendError && (
        <ErrorMessage message={trendError} className="mb-2" />
      )}
      <MarketTrendChart 
        data={marketTrendData}
        isLoading={trendLoading}
        error={trendError}
      />
    </div>
  );
};

export default MarketTrendsTab;
