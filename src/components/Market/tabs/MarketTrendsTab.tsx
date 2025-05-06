
import React, { useState } from "react";
import { ErrorMessage } from '@/components/shared/LoadingStates';
import { MarketTrendChart } from '../MarketTrends/MarketTrendChart';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MarketTrendData } from '../MarketTrends/types';
import { Download } from "lucide-react";
import { exportChartAsImage } from '@/utils/chartExport';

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
  const [exportLoading, setExportLoading] = useState(false);
  
  const handleExportChart = async () => {
    setExportLoading(true);
    try {
      await exportChartAsImage('market-trend-chart', 'تحليل-اتجاهات-السوق');
    } catch (error) {
      console.error('خطأ في تصدير المخطط:', error);
    } finally {
      setExportLoading(false);
    }
  };
  
  return (
    <div className="grid gap-6">
      {trendError && (
        <ErrorMessage message={trendError} className="mb-2" />
      )}
      
      <div id="market-trend-chart">
        <MarketTrendChart 
          data={marketTrendData}
          isLoading={trendLoading}
          error={trendError}
        />
      </div>
      
      <Card>
        <CardContent className="flex items-center justify-between py-4">
          <p className="text-sm text-muted-foreground">
            يمكنك تصدير هذه البيانات والرسوم البيانية للاستخدام في التقارير والعروض التقديمية.
          </p>
          <Button 
            variant="outline" 
            className="flex items-center gap-2"
            onClick={handleExportChart}
            disabled={exportLoading}
          >
            <Download className="h-4 w-4" />
            {exportLoading ? 'جاري التصدير...' : 'تصدير كصورة'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default MarketTrendsTab;
