
import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { MarketTrendData } from './types';
import { getOptimalInterval } from '@/components/Financial/Charts/chartUtils';
import ChartTabs from './ChartTabs';
import { TabsContent } from '@/components/ui/tabs';
import { useIsMobile } from '@/hooks/use-mobile';

interface MarketTrendChartProps {
  data: MarketTrendData[];
  isLoading: boolean;
  error: string | null;
}

export const MarketTrendChart = ({ data, isLoading, error }: MarketTrendChartProps) => {
  const isMobile = useIsMobile();

  // التعامل مع حالة عدم وجود بيانات
  if (!data || data.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center">
        <p className="text-muted-foreground">لا توجد بيانات متاحة لعرضها</p>
      </div>
    );
  }

  // تحديد الفاصل الأمثل لعرض البيانات
  const tickInterval = getOptimalInterval(data);

  // التهيئة للرسوم البيانية
  const formatYAxis = (value: any): string => {
    const numValue = Number(value);
    if (numValue >= 1000000) {
      return `${(numValue / 1000000).toFixed(1)} مليون`;
    } else if (numValue >= 1000) {
      return `${(numValue / 1000).toFixed(0)}ألف`;
    }
    return String(value);
  };

  // تخصيص ألوان القطاعات
  const colors = {
    marketSize: "#03062f",
    yourShare: "#29e45c"
  };

  // تنسيق تلميح المخطط
  const renderCustomTooltip = (props: any) => {
    const { active, payload, label } = props;
    
    if (active && payload && payload.length) {
      return (
        <div className="bg-background p-3 border shadow-md rounded-md">
          <p className="font-bold mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={`item-${index}`} style={{ color: entry.color }} className="flex items-center justify-between gap-4">
              <span>{entry.name === "marketSize" ? "حجم السوق" : "حصتك السوقية"}</span>
              <span className="font-bold">{entry.value.toLocaleString()} ريال</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <ChartTabs marketTrendData={data} loading={isLoading}>
      <TabsContent value="line" className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 25 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis 
              dataKey="name" 
              tick={{ fill: '#3e3f5f', fontSize: isMobile ? 10 : 12 }}
              interval={tickInterval}
              padding={{ left: 10, right: 10 }}
            />
            <YAxis 
              tick={{ fill: '#3e3f5f', fontSize: isMobile ? 10 : 12 }}
              tickFormatter={formatYAxis}
              width={isMobile ? 50 : 80}
            />
            <Tooltip content={renderCustomTooltip} />
            <Legend
              iconType="circle"
              iconSize={8}
              formatter={(value) => (
                <span className="text-xs font-medium">
                  {value === "marketSize" ? "حجم السوق" : "حصتك السوقية"}
                </span>
              )}
            />
            <Line 
              type="monotone" 
              dataKey="marketSize" 
              name="marketSize"
              stroke={colors.marketSize} 
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 2 }}
              activeDot={{ r: 6, strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="yourShare"
              name="yourShare" 
              stroke={colors.yourShare} 
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 2 }}
              activeDot={{ r: 6, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </TabsContent>

      <TabsContent value="bar" className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 25 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis 
              dataKey="name" 
              tick={{ fill: '#3e3f5f', fontSize: isMobile ? 10 : 12 }}
              interval={tickInterval}
            />
            <YAxis 
              tick={{ fill: '#3e3f5f', fontSize: isMobile ? 10 : 12 }}
              tickFormatter={formatYAxis}
              width={isMobile ? 50 : 80}
            />
            <Tooltip content={renderCustomTooltip} />
            <Legend
              iconType="circle"
              iconSize={8}
              formatter={(value) => (
                <span className="text-xs font-medium">
                  {value === "marketSize" ? "حجم السوق" : "حصتك السوقية"}
                </span>
              )}
            />
            <Bar 
              dataKey="marketSize" 
              name="marketSize"
              fill={colors.marketSize}
              radius={[4, 4, 0, 0]}
              maxBarSize={isMobile ? 15 : 30}
            />
            <Bar 
              dataKey="yourShare" 
              name="yourShare" 
              fill={colors.yourShare}
              radius={[4, 4, 0, 0]}
              maxBarSize={isMobile ? 15 : 30}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors.yourShare} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </TabsContent>
    </ChartTabs>
  );
};

export default MarketTrendChart;
