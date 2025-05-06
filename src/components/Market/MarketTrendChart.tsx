
import React from 'react';
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { LineChartIcon } from "lucide-react";
import { AreaChartComponent } from '@/components/Financial/Charts';
import { Skeleton } from "@/components/ui/skeleton";

interface MarketTrendChartProps {
  data?: any[];
  isLoading?: boolean;
}

const MarketTrendChart = ({ data = [], isLoading = false }: MarketTrendChartProps) => {
  // Sample data if no data is provided
  const sampleData = data.length > 0 ? data : [
    { name: '2022', marketSize: 1000000, yourShare: 150000 },
    { name: '2023', marketSize: 1200000, yourShare: 240000 },
    { name: '2024', marketSize: 1500000, yourShare: 375000 },
    { name: '2025', marketSize: 1800000, yourShare: 540000 }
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
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <LineChartIcon className="h-5 w-5 text-primary" />
          <CardTitle>تحليل اتجاهات السوق</CardTitle>
        </div>
        <CardDescription>
          تطور حجم السوق وحصتك السوقية عبر الزمن
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[300px]">
        <AreaChartComponent 
          data={sampleData} 
          dataKeys={['marketSize', 'yourShare']} 
          colors={['#0ea5e9', '#29e45c']} 
          yAxisLabel="حجم السوق (ريال)"
          isAnimating={true}
        />
      </CardContent>
    </Card>
  );
};

export default MarketTrendChart;
