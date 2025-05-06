
import { MarketTrendChart } from './MarketTrends';
import { MarketTrendChartProps } from './MarketTrends/types';

// استدعاء المكون مع تمرير البيانات والحالة
const MarketTrendChartWrapper = (props: MarketTrendChartProps) => {
  return <MarketTrendChart {...props} />;
};

export default MarketTrendChartWrapper;
