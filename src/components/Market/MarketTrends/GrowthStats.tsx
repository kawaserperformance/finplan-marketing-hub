
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { GrowthStatistics, MarketTrendData } from './types';

interface GrowthStatsProps {
  growthStats: GrowthStatistics;
  chartData: MarketTrendData[];
}

const GrowthStats = ({ growthStats, chartData }: GrowthStatsProps) => {
  const marketGrowth = parseFloat(growthStats.market);
  const shareGrowth = parseFloat(growthStats.share);
  
  // Current market data
  const latestData = chartData[chartData.length - 1];
  const totalMarketSize = latestData?.marketSize || 0;
  const yourShare = latestData?.yourShare || 0;
  const marketSharePercentage = totalMarketSize > 0 
    ? ((yourShare / totalMarketSize) * 100).toFixed(1) 
    : "0";
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-1">
            <div className="text-sm text-muted-foreground">معدل نمو السوق</div>
            <div className="flex items-center gap-1">
              {marketGrowth >= 0 ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
              <div className={`text-xl font-semibold ${marketGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {marketGrowth}%
              </div>
            </div>
            <div className="text-xs text-muted-foreground">سنويًا</div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-1">
            <div className="text-sm text-muted-foreground">معدل نمو حصتك</div>
            <div className="flex items-center gap-1">
              {shareGrowth >= 0 ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
              <div className={`text-xl font-semibold ${shareGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {shareGrowth}%
              </div>
            </div>
            <div className="text-xs text-muted-foreground">سنويًا</div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-1">
            <div className="text-sm text-muted-foreground">حجم السوق الحالي</div>
            <div className="text-xl font-semibold">
              {totalMarketSize.toLocaleString()} ريال
            </div>
            <div className="text-xs text-muted-foreground">
              {latestData?.projection ? '(تقدير)' : ''}
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-1">
            <div className="text-sm text-muted-foreground">حصتك السوقية</div>
            <div className="text-xl font-semibold">
              {marketSharePercentage}%
            </div>
            <div className="text-xs text-muted-foreground">
              {yourShare.toLocaleString()} ريال
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GrowthStats;
