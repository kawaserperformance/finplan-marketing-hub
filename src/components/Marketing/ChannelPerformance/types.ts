
export interface ChannelPerformanceData {
  name: string;
  impressions: number;
  clicks: number;
  conversions: number;
  ctr: number;
  conversionRate: number;
  costPerClick: number;
  costPerConversion: number;
}

export interface MarketingChannelPerformanceProps {
  selectedChannels: string[];
  marketData?: any;
}

export interface ChannelMetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

export interface CostAnalysisDataItem {
  name: string;
  costPerClick: number;
  costPerConversion: number;
  conversionRate: number;
}

export interface TrendDataItem {
  month: string;
  impressions: number;
  clicks: number;
  conversions: number;
}

export interface ConversionRateItem {
  name: string;
  rate: string;
}
