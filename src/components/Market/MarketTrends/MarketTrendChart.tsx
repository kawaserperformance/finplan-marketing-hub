
import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ChartControls, 
  TimeFrameSelector,
  GrowthScenarioSelector,
  ChartTabs,
  GrowthStats,
  ChartFooter
} from '.';
import { MarketTrendData, GrowthStatistics, TimeFrame, GrowthScenario, MarketTrendChartProps } from './types';
import { AlertTriangle } from 'lucide-react';
import { ErrorMessage, LoadingContainer } from '@/components/shared/LoadingStates';

export const MarketTrendChart = ({ 
  data = [], 
  isLoading = false,
  error = null
}: MarketTrendChartProps) => {
  const [showAnimation, setShowAnimation] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const [showProjections, setShowProjections] = useState(false);
  const [timeFrame, setTimeFrame] = useState<TimeFrame>('yearly');
  const [growthScenario, setGrowthScenario] = useState<GrowthScenario>('normal');
  
  // بيانات أساسية إذا لم يتم توفير بيانات
  const baseData: MarketTrendData[] = data.length > 0 ? data : [
    { name: '2022', marketSize: 1000000, yourShare: 150000 },
    { name: '2023', marketSize: 1200000, yourShare: 240000 },
    { name: '2024', marketSize: 1500000, yourShare: 375000 },
    { name: '2025', marketSize: 1800000, yourShare: 540000 }
  ];
  
  // استخراج معدل النمو من البيانات
  const growthStats: GrowthStatistics = useMemo(() => {
    if (baseData.length < 2) return { market: '0', share: '0' };
    
    const firstYear = baseData[0];
    const lastYear = baseData[baseData.length - 1];
    const yearsDiff = parseInt(lastYear.name) - parseInt(firstYear.name);
    if (yearsDiff <= 0) return { market: '0', share: '0' };
    
    const marketGrowth = ((lastYear.marketSize / firstYear.marketSize) ** (1/yearsDiff) - 1) * 100;
    const shareGrowth = ((lastYear.yourShare / firstYear.yourShare) ** (1/yearsDiff) - 1) * 100;
    
    return {
      market: marketGrowth.toFixed(1),
      share: shareGrowth.toFixed(1)
    };
  }, [baseData]);

  // بيانات مُولّدة للتوقعات بناءً على إعدادات المستخدم
  const chartData: MarketTrendData[] = useMemo(() => {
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
      const detailedData: MarketTrendData[] = [];
      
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
  
  if (error) {
    return (
      <Card className="h-full">
        <CardContent className="flex flex-col items-center justify-center h-64 p-6">
          <AlertTriangle className="h-10 w-10 text-amber-500 mb-4" />
          <h3 className="text-lg font-medium mb-2">خطأ في تحميل البيانات</h3>
          <p className="text-muted-foreground text-center">{error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={zoomed ? "h-full col-span-full transition-all duration-300" : "h-full transition-all duration-300"}>
      <CardHeader>
        <ChartControls 
          zoomed={zoomed}
          setZoomed={setZoomed}
          showProjections={showProjections}
          setShowProjections={setShowProjections}
        />
        <div>
          <p className="text-muted-foreground">
            تطور حجم السوق وحصتك السوقية عبر الزمن
          </p>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="mb-6 flex flex-wrap gap-4">
          <TimeFrameSelector 
            timeFrame={timeFrame} 
            onTimeFrameChange={setTimeFrame} 
          />
          
          <GrowthScenarioSelector 
            growthScenario={growthScenario}
            onGrowthScenarioChange={setGrowthScenario}
            showProjections={showProjections}
          />
        </div>
        
        <ChartTabs 
          chartData={chartData} 
          zoomed={zoomed} 
          showAnimation={showAnimation} 
        />
        
        <GrowthStats 
          growthStats={growthStats} 
          chartData={chartData} 
        />
      </CardContent>
      
      <CardFooter>
        <ChartFooter 
          showAnimation={showAnimation}
          setShowAnimation={setShowAnimation}
          showProjections={showProjections}
          baseData={baseData}
        />
      </CardFooter>
    </Card>
  );
};
