
import { ChannelPerformanceData, ConversionRateItem } from './types';

// Helper to safely convert values to fixed decimal format
export const safeToFixed = (value: any, decimals: number = 2): string => {
  if (typeof value === 'number') {
    return value.toFixed(decimals);
  } else if (typeof value === 'string' && !isNaN(parseFloat(value))) {
    return parseFloat(value).toFixed(decimals);
  }
  return '0.00'; // Default value
};

// Get channel data based on channel ID
export const getChannelData = (channelId: string): ChannelPerformanceData => {
  switch (channelId) {
    case 'social_media':
      return { 
        name: 'وسائل التواصل', 
        impressions: 12000, 
        clicks: 1500, 
        conversions: 120, 
        ctr: 12.5, 
        conversionRate: 8.0, 
        costPerClick: 2.5,
        costPerConversion: 31.25
      };
    case 'search_engine':
      return { 
        name: 'محركات البحث', 
        impressions: 8000, 
        clicks: 2000, 
        conversions: 180, 
        ctr: 25.0, 
        conversionRate: 9.0, 
        costPerClick: 3.2,
        costPerConversion: 35.56
      };
    case 'email':
      return { 
        name: 'البريد الإلكتروني', 
        impressions: 5000, 
        clicks: 1200, 
        conversions: 150, 
        ctr: 24.0, 
        conversionRate: 12.5, 
        costPerClick: 0.8,
        costPerConversion: 6.4
      };
    case 'content':
      return { 
        name: 'التسويق بالمحتوى', 
        impressions: 7500, 
        clicks: 950, 
        conversions: 90, 
        ctr: 12.67, 
        conversionRate: 9.47, 
        costPerClick: 1.8,
        costPerConversion: 19.0
      };
    case 'influencer':
      return { 
        name: 'المؤثرين', 
        impressions: 15000, 
        clicks: 1800, 
        conversions: 110, 
        ctr: 12.0, 
        conversionRate: 6.11, 
        costPerClick: 4.5,
        costPerConversion: 73.64
      };
    default:
      return { 
        name: channelId, 
        impressions: 5000, 
        clicks: 800, 
        conversions: 60, 
        ctr: 16.0, 
        conversionRate: 7.5, 
        costPerClick: 2.0,
        costPerConversion: 26.67
      };
  }
};

// Calculate data for trends over time (sample data)
export const getTrendsData = (): { month: string; impressions: number; clicks: number; conversions: number }[] => {
  return [
    { month: 'يناير', impressions: 8000, clicks: 1200, conversions: 90 },
    { month: 'فبراير', impressions: 9500, clicks: 1400, conversions: 105 },
    { month: 'مارس', impressions: 12000, clicks: 1800, conversions: 145 },
    { month: 'أبريل', impressions: 15000, clicks: 2200, conversions: 180 },
    { month: 'مايو', impressions: 18000, clicks: 2600, conversions: 210 },
    { month: 'يونيو', impressions: 21000, clicks: 3000, conversions: 250 }
  ];
};

// Find the best performing channel based on conversion rate
export const getBestPerformingChannel = (chartData: ChannelPerformanceData[]): ChannelPerformanceData => {
  return chartData.reduce((prev, current) => 
    (current.conversionRate > prev.conversionRate) ? current : prev
  );
};

// Find the worst performing channel based on conversion rate
export const getWorstPerformingChannel = (chartData: ChannelPerformanceData[]): ChannelPerformanceData => {
  return chartData.reduce((prev, current) => 
    (current.conversionRate < prev.conversionRate) ? current : prev
  );
};

// Find the best value channel based on cost per conversion
export const getBestValueChannel = (chartData: ChannelPerformanceData[]): ChannelPerformanceData => {
  return chartData.reduce((prev, current) => 
    (current.costPerConversion < prev.costPerConversion) ? current : prev
  );
};

// Find the most expensive channel based on cost per conversion
export const getMostExpensiveChannel = (chartData: ChannelPerformanceData[]): ChannelPerformanceData => {
  return chartData.reduce((prev, current) => 
    (current.costPerConversion > prev.costPerConversion) ? current : prev
  );
};

// Calculate conversion rates for display
export const calculateConversionRates = (chartData: ChannelPerformanceData[]): ConversionRateItem[] => {
  return chartData.map(channel => ({
    name: channel.name,
    rate: ((channel.conversions / channel.clicks) * 100).toFixed(1)
  }));
};

// Calculate total metrics from chart data
export const calculateTotalMetrics = (chartData: ChannelPerformanceData[]) => {
  const totalImpressions = chartData.reduce((sum, channel) => sum + channel.impressions, 0);
  const totalClicks = chartData.reduce((sum, channel) => sum + channel.clicks, 0);
  const totalConversions = chartData.reduce((sum, channel) => sum + channel.conversions, 0);
  const averageConversionRate = totalClicks > 0 
    ? ((totalConversions / totalClicks) * 100).toFixed(1) 
    : "0.0";
    
  return {
    totalImpressions,
    totalClicks,
    totalConversions,
    averageConversionRate
  };
};
