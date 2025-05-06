
import { MarketTrendChart } from './MarketTrends/MarketTrendChart';
import { MarketTrendChartProps } from './MarketTrends/types';

const MarketTrendChartWrapper = (props: MarketTrendChartProps) => {
  return <MarketTrendChart {...props} />;
};

export default MarketTrendChartWrapper;
