
export interface MarketTrendData {
  name: string;
  marketSize: number;
  yourShare: number;
  projection?: boolean;
}

export interface GrowthStatistics {
  market: string;
  share: string;
}

export type TimeFrame = 'yearly' | 'quarterly' | 'monthly';
export type GrowthScenario = 'normal' | 'optimistic' | 'pessimistic';

export interface MarketTrendChartProps {
  data?: any[];
  isLoading?: boolean;
}
