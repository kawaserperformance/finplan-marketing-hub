
import React, { useState } from "react";
import { ErrorMessage } from '@/components/shared/LoadingStates';
import { MarketTrendChart } from '../MarketTrends/MarketTrendChart';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MarketTrendData } from '../MarketTrends/types';
import { Download, Share2, Printer } from "lucide-react";
import { exportChartAsImage } from '@/utils/chartExport';
import { toast } from "sonner";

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
      toast.success("تم تصدير المخطط بنجاح");
    } catch (error) {
      console.error('خطأ في تصدير المخطط:', error);
      toast.error("حدث خطأ أثناء تصدير المخطط");
    } finally {
      setExportLoading(false);
    }
  };

  const handlePrint = () => {
    toast.info("جاري تحضير المخطط للطباعة...");
    setTimeout(() => {
      window.print();
    }, 300);
  }
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'تحليل اتجاهات السوق',
        text: 'إليك تحليل اتجاهات السوق للنشاط التجاري',
      })
      .then(() => toast.success("تمت مشاركة التحليل"))
      .catch((error) => {
        console.error('خطأ في مشاركة التحليل:', error);
        toast.error("تعذرت مشاركة التحليل");
      });
    } else {
      toast.info("المشاركة غير متاحة في هذا المتصفح");
    }
  }
  
  return (
    <div className="grid gap-6">
      {trendError && (
        <ErrorMessage message={trendError} className="mb-2" />
      )}
      
      <div id="market-trend-chart" className="print:mt-10 print:mx-auto">
        <MarketTrendChart 
          data={marketTrendData}
          isLoading={trendLoading}
          error={trendError}
        />
      </div>
      
      <Card className="print:hidden">
        <CardContent className="flex items-center justify-between py-4">
          <p className="text-sm text-muted-foreground">
            يمكنك تصدير هذه البيانات والرسوم البيانية للاستخدام في التقارير والعروض التقديمية.
          </p>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              className="flex items-center gap-2"
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4" />
              مشاركة
            </Button>
            
            <Button 
              variant="outline" 
              size="sm"
              className="flex items-center gap-2"
              onClick={handlePrint}
            >
              <Printer className="h-4 w-4" />
              طباعة
            </Button>
            
            <Button 
              variant="outline" 
              className="flex items-center gap-2"
              onClick={handleExportChart}
              disabled={exportLoading}
            >
              <Download className="h-4 w-4" />
              {exportLoading ? 'جاري التصدير...' : 'تصدير كصورة'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MarketTrendsTab;
