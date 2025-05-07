
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ZoomIn, ZoomOut, LineChart, BarChart2, Maximize } from 'lucide-react';
import { MarketTrendData } from './types';

interface ChartTabsProps {
  children: React.ReactNode;
  marketTrendData: MarketTrendData[];
  loading: boolean;
}

const ChartTabs = ({ children, marketTrendData, loading }: ChartTabsProps) => {
  const [activeTab, setActiveTab] = useState<string>('line');
  const [zoomLevel, setZoomLevel] = useState<[number, number]>([0, 100]);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // تحديد عدد السنوات في البيانات
  const yearsCount = marketTrendData.length;
  
  // تحديد نطاق الزوم بناءً على نسبة مئوية
  const handleZoomChange = (values: number[]) => {
    if (values.length === 2) {
      setZoomLevel([values[0], values[1]]);
    }
  };
  
  // زيادة التكبير
  const zoomIn = () => {
    const range = zoomLevel[1] - zoomLevel[0];
    if (range > 20) { // لا تسمح بالتكبير أكثر من اللازم
      const center = (zoomLevel[0] + zoomLevel[1]) / 2;
      const newRange = range * 0.7;
      const newStart = Math.max(0, center - newRange / 2);
      const newEnd = Math.min(100, center + newRange / 2);
      setZoomLevel([newStart, newEnd]);
    }
  };
  
  // تقليل التكبير
  const zoomOut = () => {
    const range = zoomLevel[1] - zoomLevel[0];
    if (range < 100) { // لا تسمح بالتصغير أكثر من 100%
      const center = (zoomLevel[0] + zoomLevel[1]) / 2;
      const newRange = Math.min(100, range * 1.3);
      const newStart = Math.max(0, center - newRange / 2);
      const newEnd = Math.min(100, center + newRange / 2);
      setZoomLevel([newStart, newEnd]);
    }
  };
  
  // إعادة تعيين التكبير
  const resetZoom = () => {
    setZoomLevel([0, 100]);
  };
  
  // تفعيل وضع ملء الشاشة
  const toggleFullscreen = () => {
    const chartElement = document.getElementById('market-trend-chart-container');
    if (chartElement) {
      if (!isFullscreen) {
        if (chartElement.requestFullscreen) {
          chartElement.requestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  return (
    <div id="market-trend-chart-container" className="relative">
      <Tabs defaultValue={activeTab} onValueChange={setActiveTab}>
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-4">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="line" className="flex items-center gap-2">
              <LineChart className="h-4 w-4" />
              <span className="hidden md:inline">خط بياني</span>
            </TabsTrigger>
            <TabsTrigger value="bar" className="flex items-center gap-2">
              <BarChart2 className="h-4 w-4" />
              <span className="hidden md:inline">رسم شريطي</span>
            </TabsTrigger>
          </TabsList>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={zoomIn} 
              disabled={loading || zoomLevel[1] - zoomLevel[0] <= 20}
              title="تكبير"
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={zoomOut} 
              disabled={loading || zoomLevel[1] - zoomLevel[0] >= 100}
              title="تصغير"
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={resetZoom} 
              disabled={loading || (zoomLevel[0] === 0 && zoomLevel[1] === 100)}
              title="إعادة تعيين"
            >
              <span className="text-xs">100%</span>
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={toggleFullscreen} 
              disabled={loading}
              title="ملء الشاشة"
            >
              <Maximize className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="mb-6">
          {!loading && yearsCount > 2 && (
            <Card className="bg-muted/10">
              <CardContent className="py-4">
                <Slider
                  value={[zoomLevel[0], zoomLevel[1]]}
                  min={0}
                  max={100}
                  step={1}
                  onValueChange={handleZoomChange}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>{marketTrendData[0]?.name}</span>
                  <span>{marketTrendData[Math.floor(yearsCount / 2)]?.name}</span>
                  <span>{marketTrendData[yearsCount - 1]?.name}</span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
        
        {children}
      </Tabs>
    </div>
  );
};

export default ChartTabs;
