
import React, { useState, useMemo } from 'react';
import { CardDescription, CardHeader, CardTitle, Card, CardContent, CardFooter } from "@/components/ui/card";
import { LineChartIcon, ZoomIn, ZoomOut, RefreshCw, Filter, Calendar } from "lucide-react";
import { AreaChartComponent } from '@/components/Financial/Charts';
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface MarketTrendChartProps {
  data?: any[];
  isLoading?: boolean;
}

const MarketTrendChart = ({ data = [], isLoading = false }: MarketTrendChartProps) => {
  const [showAnimation, setShowAnimation] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const [showProjections, setShowProjections] = useState(false);
  const [timeFrame, setTimeFrame] = useState<'yearly' | 'quarterly' | 'monthly'>('yearly');
  const [growthScenario, setGrowthScenario] = useState<'normal' | 'optimistic' | 'pessimistic'>('normal');
  
  // بيانات أساسية إذا لم يتم توفير بيانات
  const baseData = data.length > 0 ? data : [
    { name: '2022', marketSize: 1000000, yourShare: 150000 },
    { name: '2023', marketSize: 1200000, yourShare: 240000 },
    { name: '2024', marketSize: 1500000, yourShare: 375000 },
    { name: '2025', marketSize: 1800000, yourShare: 540000 }
  ];
  
  // بيانات مُولّدة للتوقعات بناءً على إعدادات المستخدم
  const chartData = useMemo(() => {
    let processedData = [...baseData];
    
    // إذا كان مطلوباً عرض التوقعات، إضافة سنوات إضافية
    if (showProjections) {
      // معاملات النمو المختلفة بناءً على السيناريو المختار
      const growthFactors = {
        normal: { market: 0.15, share: 0.2 },
        optimistic: { market: 0.25, share: 0.3 },
        pessimistic: { market: 0.05, share: 0.1 }
      };
      
      const factor = growthFactors[growthScenario];
      const lastYear = baseData[baseData.length - 1];
      
      for (let i = 1; i <= 3; i++) {
        const nextYearNum = parseInt(lastYear.name) + i;
        processedData.push({
          name: nextYearNum.toString(),
          marketSize: Math.round(lastYear.marketSize * Math.pow(1 + factor.market, i)),
          yourShare: Math.round(lastYear.yourShare * Math.pow(1 + factor.share, i)),
          projection: true
        });
      }
    }
    
    // تحويل البيانات حسب الإطار الزمني المختار
    if (timeFrame === 'quarterly' || timeFrame === 'monthly') {
      const detailedData: any[] = [];
      
      processedData.forEach(yearData => {
        if (timeFrame === 'quarterly') {
          // إنشاء بيانات ربع سنوية
          for (let q = 1; q <= 4; q++) {
            const quarterFactor = 0.85 + (q * 0.05); // تعديل بسيط للتنويع
            detailedData.push({
              name: `${yearData.name} Q${q}`,
              marketSize: Math.round(yearData.marketSize * 0.25 * quarterFactor),
              yourShare: Math.round(yearData.yourShare * 0.25 * quarterFactor),
              projection: yearData.projection
            });
          }
        } else {
          // إنشاء بيانات شهرية
          for (let m = 1; m <= 12; m++) {
            const monthFactor = 0.9 + (m * 0.01); // تعديل بسيط للتنويع
            detailedData.push({
              name: `${yearData.name}/${m}`,
              marketSize: Math.round(yearData.marketSize * (1/12) * monthFactor),
              yourShare: Math.round(yearData.yourShare * (1/12) * monthFactor),
              projection: yearData.projection
            });
          }
        }
      });
      
      return detailedData;
    }
    
    return processedData;
  }, [baseData, showProjections, growthScenario, timeFrame]);

  // استخراج معدل النمو من البيانات
  const growthStats = useMemo(() => {
    if (baseData.length < 2) return { market: 0, share: 0 };
    
    const firstYear = baseData[0];
    const lastYear = baseData[baseData.length - 1];
    const yearsDiff = parseInt(lastYear.name) - parseInt(firstYear.name);
    if (yearsDiff <= 0) return { market: 0, share: 0 };
    
    const marketGrowth = ((lastYear.marketSize / firstYear.marketSize) ** (1/yearsDiff) - 1) * 100;
    const shareGrowth = ((lastYear.yourShare / firstYear.yourShare) ** (1/yearsDiff) - 1) * 100;
    
    return {
      market: marketGrowth.toFixed(1),
      share: shareGrowth.toFixed(1)
    };
  }, [baseData]);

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
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    onClick={() => setZoomed(!zoomed)}
                    className="h-8 w-8"
                  >
                    {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{zoomed ? 'تصغير المخطط' : 'تكبير المخطط'}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    onClick={() => setShowProjections(!showProjections)}
                    className={`h-8 w-8 ${showProjections ? 'bg-primary/10' : ''}`}
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{showProjections ? 'إخفاء التوقعات المستقبلية' : 'إظهار التوقعات المستقبلية'}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
        <CardDescription>
          تطور حجم السوق وحصتك السوقية عبر الزمن
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="mb-6 flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="timeframe-selector" className="text-sm">الإطار الزمني:</Label>
            <Select value={timeFrame} onValueChange={(value) => setTimeFrame(value as any)}>
              <SelectTrigger className="h-8 w-40">
                <SelectValue placeholder="اختر الإطار الزمني" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yearly">سنوي</SelectItem>
                <SelectItem value="quarterly">ربع سنوي</SelectItem>
                <SelectItem value="monthly">شهري</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {showProjections && (
            <div className="flex items-center gap-2">
              <Label htmlFor="scenario-selector" className="text-sm">سيناريو النمو:</Label>
              <Select value={growthScenario} onValueChange={(value) => setGrowthScenario(value as any)}>
                <SelectTrigger className="h-8 w-40">
                  <SelectValue placeholder="اختر سيناريو النمو" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">معتدل</SelectItem>
                  <SelectItem value="optimistic">متفائل</SelectItem>
                  <SelectItem value="pessimistic">متشائم</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
        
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
                tooltipFormatter={(value) => `${Number(value).toLocaleString()} ريال`}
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
                tooltipFormatter={(value) => `${Number(value).toLocaleString()} ريال`}
              />
            </TabsContent>
          </Tabs>
        </div>
        
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 border rounded-md bg-muted/10">
            <h4 className="text-sm font-medium mb-1">معدل نمو السوق</h4>
            <p className={`text-xl font-bold ${parseFloat(growthStats.market) > 15 ? 'text-green-600' : parseFloat(growthStats.market) > 5 ? 'text-primary' : 'text-amber-600'}`}>
              {growthStats.market}% سنوياً
            </p>
          </div>
          
          <div className="p-3 border rounded-md bg-muted/10">
            <h4 className="text-sm font-medium mb-1">معدل نمو حصتك السوقية</h4>
            <p className={`text-xl font-bold ${parseFloat(growthStats.share) > 20 ? 'text-green-600' : parseFloat(growthStats.share) > 10 ? 'text-primary' : 'text-amber-600'}`}>
              {growthStats.share}% سنوياً
            </p>
          </div>
          
          <div className="p-3 border rounded-md bg-muted/10">
            <h4 className="text-sm font-medium mb-1">الحصة السوقية الحالية</h4>
            <p className="text-xl font-bold">
              {((chartData.find(item => !item.projection) || chartData[chartData.length - 1]).yourShare / 
                (chartData.find(item => !item.projection) || chartData[chartData.length - 1]).marketSize * 100).toFixed(1)}%
            </p>
          </div>
        </div>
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
          {showProjections ? `تعرض بيانات متوقعة حتى ${parseInt(baseData[baseData.length - 1].name) + 3}` : `تعرض بيانات فعلية حتى ${baseData[baseData.length - 1].name}`}
        </div>
      </CardFooter>
    </Card>
  );
};

export default MarketTrendChart;
