
import React, { useState } from 'react';
import { CardDescription, CardHeader, CardTitle, Card, CardContent, CardFooter } from "@/components/ui/card";
import { LineChartIcon, ZoomIn, ZoomOut, RefreshCw } from "lucide-react";
import { AreaChartComponent } from '@/components/Financial/Charts';
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface MarketTrendChartProps {
  data?: any[];
  isLoading?: boolean;
}

const MarketTrendChart = ({ data = [], isLoading = false }: MarketTrendChartProps) => {
  const [showAnimation, setShowAnimation] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const [showProjections, setShowProjections] = useState(false);
  
  // Sample data if no data is provided
  const baseData = data.length > 0 ? data : [
    { name: '2022', marketSize: 1000000, yourShare: 150000 },
    { name: '2023', marketSize: 1200000, yourShare: 240000 },
    { name: '2024', marketSize: 1500000, yourShare: 375000 },
    { name: '2025', marketSize: 1800000, yourShare: 540000 }
  ];
  
  // Add projections if enabled
  const chartData = !showProjections ? baseData : [
    ...baseData,
    { name: '2026', marketSize: 2100000, yourShare: 630000, projection: true },
    { name: '2027', marketSize: 2400000, yourShare: 720000, projection: true },
  ];

  if (isLoading) {
    return (
      <Card className="h-full">
        <CardHeader>
          <Skeleton className="h-6 w-[250px]" />
          <Skeleton className="h-4 w-[300px]" />
        </CardHeader>
        <CardContent className="h-[300px]">
          <Skeleton className="h-full w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={zoomed ? "h-full col-span-full transition-all duration-300" : "h-full transition-all duration-300"}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <LineChartIcon className="h-5 w-5 text-primary" />
            <CardTitle>تحليل اتجاهات السوق</CardTitle>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => setZoomed(!zoomed)}
              className="h-8 w-8"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => setShowProjections(!showProjections)}
              className="h-8 w-8"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <CardDescription>
          تطور حجم السوق وحصتك السوقية عبر الزمن
        </CardDescription>
      </CardHeader>
      <CardContent className={zoomed ? "h-[500px]" : "h-[300px]"}>
        <AreaChartComponent 
          data={chartData} 
          dataKeys={['marketSize', 'yourShare']} 
          colors={['#0ea5e9', '#29e45c']} 
          yAxisLabel="حجم السوق (ريال)"
          isAnimating={showAnimation}
          allowZoom={true}
          tooltipFormatter={(value) => `${Number(value).toLocaleString()} ريال`}
        />
      </CardContent>
      <CardFooter className="flex justify-between items-center border-t pt-3">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Switch 
            id="animation-toggle" 
            checked={showAnimation} 
            onCheckedChange={setShowAnimation} 
          />
          <Label htmlFor="animation-toggle" className="text-sm">تفعيل الرسوم المتحركة</Label>
        </div>
        <div className="text-xs text-muted-foreground">
          {showProjections ? 'تعرض بيانات متوقعة حتى 2027' : 'تعرض بيانات فعلية حتى 2025'}
        </div>
      </CardFooter>
    </Card>
  );
};

export default MarketTrendChart;
