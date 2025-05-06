
export interface MarketTrendData {
  name: string;
  marketSize: number;
  yourShare: number;
  projection?: boolean;
}

export interface MarketTrendChartProps {
  data: MarketTrendData[];
  isLoading?: boolean;
  error?: string | null;
}

export type TimeFrame = 'yearly' | 'quarterly' | 'monthly';
export type GrowthScenario = 'normal' | 'optimistic' | 'pessimistic';

export interface GrowthStatistics {
  market: string;
  share: string;
}
