
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AreaChartComponent } from '@/components/Financial/Charts';
import { MarketTrendData } from './types';

interface ChartTabsProps {
  chartData: MarketTrendData[];
  zoomed: boolean;
  showAnimation: boolean;
}

const ChartTabs = ({ chartData, zoomed, showAnimation }: ChartTabsProps) => {
  const tooltipFormatter = (value: any) => `${Number(value).toLocaleString()} ريال`;
  
  return (
    <div className={zoomed ? "h-[500px]" : "h-[300px]"}>
      <Tabs defaultValue="area">
        <TabsList className="mb-4 w-fit">
          <TabsTrigger value="area">مخطط منطقة</TabsTrigger>
          <TabsTrigger value="line">مخطط خطي</TabsTrigger>
        </TabsList>
        
        <TabsContent value="area">
          <AreaChartComponent 
            data={chartData} 
            dataKeys={['marketSize', 'yourShare']} 
            colors={['#0ea5e9', '#29e45c']} 
            yAxisLabel="حجم السوق (ريال)"
            isAnimating={showAnimation}
            allowZoom={true}
            tooltipFormatter={tooltipFormatter}
            type="area"
          />
        </TabsContent>
        
        <TabsContent value="line">
          <AreaChartComponent 
            data={chartData} 
            dataKeys={['marketSize', 'yourShare']} 
            colors={['#0ea5e9', '#29e45c']} 
            yAxisLabel="حجم السوق (ريال)"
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
