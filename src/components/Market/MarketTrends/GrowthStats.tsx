
import React from 'react';
import { GrowthStatistics, MarketTrendData } from './types';

interface GrowthStatsProps {
  growthStats: GrowthStatistics;
  chartData: MarketTrendData[];
}

const GrowthStats = ({ growthStats, chartData }: GrowthStatsProps) => {
  const calculateCurrentMarketShare = () => {
    const currentData = chartData.find(item => !item.projection) || chartData[chartData.length - 1];
    return ((currentData.yourShare / currentData.marketSize) * 100).toFixed(1);
  };

  return (
    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-3 border rounded-md bg-muted/10">
        <h4 className="text-sm font-medium mb-1">معدل نمو السوق</h4>
        <p className={`text-xl font-bold ${Number(growthStats.market) > 15 ? 'text-green-600' : Number(growthStats.market) > 5 ? 'text-primary' : 'text-amber-600'}`}>
          {growthStats.market}% سنوياً
        </p>
      </div>
      
      <div className="p-3 border rounded-md bg-muted/10">
        <h4 className="text-sm font-medium mb-1">معدل نمو حصتك السوقية</h4>
        <p className={`text-xl font-bold ${Number(growthStats.share) > 20 ? 'text-green-600' : Number(growthStats.share) > 10 ? 'text-primary' : 'text-amber-600'}`}>
          {growthStats.share}% سنوياً
        </p>
      </div>
      
      <div className="p-3 border rounded-md bg-muted/10">
        <h4 className="text-sm font-medium mb-1">الحصة السوقية الحالية</h4>
        <p className="text-xl font-bold">
          {calculateCurrentMarketShare()}%
        </p>
      </div>
    </div>
  );
};

export default GrowthStats;
