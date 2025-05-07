
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AreaChartComponent } from '@/components/Financial/Charts';
import { MarketTrendData } from './types';
import { useIsMobile } from '@/hooks/use-mobile';
import { Badge } from '@/components/ui/badge';
import { ChevronUp, ChevronDown, ZoomIn, ZoomOut, Maximize2, Minimize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ChartTabsProps {
  chartData: MarketTrendData[];
  zoomed: boolean;
  showAnimation: boolean;
}

const ChartTabs = ({ chartData, zoomed, showAnimation }: ChartTabsProps) => {
  const tooltipFormatter = (value: any) => `${Number(value).toLocaleString()} ريال`;
  const isMobile = useIsMobile();
  const [localZoom, setLocalZoom] = useState<boolean>(false);
  const [yAxisScale, setYAxisScale] = useState<'auto' | 'fixed'>('auto');
  
  // تحديد البيانات التوقعية إن وجدت
  const hasProjections = chartData.some(item => item.projection);
  
  // العرض والارتفاع المتغير حسب حالة التكبير
  const chartHeight = zoomed ? "h-[500px]" : 
                     localZoom ? "h-[450px]" : 
                     isMobile ? "h-[250px] pb-6" : "h-[350px]";
  
  const yAxisDomain = yAxisScale === 'fixed' 
    ? [0, Math.ceil(Math.max(...chartData.map(item => item.marketSize)) * 1.1)]
    : undefined;
  
  return (
    <div className={`${chartHeight} transition-all duration-300 ease-in-out`}>
      <div className="flex justify-between items-center mb-3">
        <Tabs defaultValue="area" className="w-full">
          <div className="flex justify-between items-center">
            <TabsList className="mb-2 md:mb-4 w-fit bg-muted/30 p-1 rounded-md" aria-label="نوع المخطط البياني">
              <TabsTrigger 
                value="area" 
                className="text-xs md:text-sm data-[state=active]:bg-background data-[state=active]:shadow-sm"
              >
                مخطط منطقة
              </TabsTrigger>
              <TabsTrigger 
                value="line" 
                className="text-xs md:text-sm data-[state=active]:bg-background data-[state=active]:shadow-sm"
              >
                مخطط خطي
              </TabsTrigger>
            </TabsList>
            
            <div className="flex gap-1">
              <Button 
                variant="outline" 
                size="sm" 
                className="h-8 w-8 p-0" 
                onClick={() => setLocalZoom(!localZoom)}
                title={localZoom ? "تصغير" : "تكبير"}
              >
                {localZoom ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </Button>
              
              <Button 
                variant="outline" 
                size="sm" 
                className="h-8 w-8 p-0" 
                onClick={() => setYAxisScale(yAxisScale === 'auto' ? 'fixed' : 'auto')}
                title={yAxisScale === 'auto' ? "تثبيت المقياس" : "مقياس تلقائي"}
              >
                {yAxisScale === 'auto' ? <ZoomIn className="h-4 w-4" /> : <ZoomOut className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          
          {hasProjections && (
            <Badge variant="outline" className="mr-1 mb-2 bg-amber-50/50">
              يتضمن بيانات توقعية
            </Badge>
          )}
          
          <TabsContent value="area" tabIndex={0} className="animate-fade-in">
            <AreaChartComponent 
              data={chartData} 
              dataKeys={['marketSize', 'yourShare']} 
              colors={['#0ea5e9', '#29e45c']} 
              yAxisLabel={isMobile ? "" : "حجم السوق (ريال)"}
              isAnimating={showAnimation}
              allowZoom={true}
              tooltipFormatter={tooltipFormatter}
              yAxisDomain={yAxisDomain}
              type="area"
            />
          </TabsContent>
          
          <TabsContent value="line" tabIndex={0} className="animate-fade-in">
            <AreaChartComponent 
              data={chartData} 
              dataKeys={['marketSize', 'yourShare']} 
              colors={['#0ea5e9', '#29e45c']} 
              yAxisLabel={isMobile ? "" : "حجم السوق (ريال)"}
              type="line"
              isAnimating={showAnimation}
              allowZoom={true}
              tooltipFormatter={tooltipFormatter}
              yAxisDomain={yAxisDomain}
            />
          </TabsContent>
        </Tabs>
      </div>
      
      {chartData.length > 0 && (
        <div className="flex justify-end mt-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="flex items-center">
              <span className="inline-block w-3 h-3 mr-1 bg-[#29e45c] rounded-sm"></span>
              حصتك السوقية
            </div>
            <div className="flex items-center">
              <span className="inline-block w-3 h-3 mr-1 bg-[#0ea5e9] rounded-sm"></span>
              حجم السوق
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChartTabs;
