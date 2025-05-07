
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AreaChartComponent } from '@/components/Financial/Charts';
import { MarketTrendData } from './types';
import { useIsMobile } from '@/hooks/use-mobile';

interface ChartTabsProps {
  chartData: MarketTrendData[];
  zoomed: boolean;
  showAnimation: boolean;
}

const ChartTabs = ({ chartData, zoomed, showAnimation }: ChartTabsProps) => {
  const tooltipFormatter = (value: any) => `${Number(value).toLocaleString()} ريال`;
  const isMobile = useIsMobile();
  
  return (
    <div className={zoomed ? "h-[500px]" : isMobile ? "h-[250px] pb-6" : "h-[350px]"}>
      <Tabs defaultValue="area">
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
        
        <TabsContent value="area" tabIndex={0} className="animate-fade-in">
          <AreaChartComponent 
            data={chartData} 
            dataKeys={['marketSize', 'yourShare']} 
            colors={['#0ea5e9', '#29e45c']} 
            yAxisLabel={isMobile ? "" : "حجم السوق (ريال)"}
            isAnimating={showAnimation}
            allowZoom={true}
            tooltipFormatter={tooltipFormatter}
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
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ChartTabs;
