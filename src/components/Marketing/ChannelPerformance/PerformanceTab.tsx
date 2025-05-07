
import React from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { ChartContainer } from "@/components/ui/chart";
import { ChannelPerformanceData, ConversionRateItem } from './types';
import { getBestPerformingChannel, getWorstPerformingChannel } from './helpers';

interface PerformanceTabProps {
  chartData: ChannelPerformanceData[];
  conversionRates: ConversionRateItem[];
}

const PerformanceTab = ({ chartData, conversionRates }: PerformanceTabProps) => {
  const bestChannel = getBestPerformingChannel(chartData);
  const worstChannel = getWorstPerformingChannel(chartData);

  const renderTooltipContent = ({ payload, label }: any) => {
    if (!payload || !payload.length) return null;
    
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="mb-1 border-b px-2 py-1 font-medium">{label}</div>
        <div className="grid gap-1.5 p-2">
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center gap-2">
              <div
                className="h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="min-w-24 flex-1 font-medium text-muted-foreground">
                {entry.name === "impressions" ? "مشاهدات" : 
                 entry.name === "clicks" ? "نقرات" : "تحويلات"}
              </span>
              <span className="font-medium tabular-nums">
                {`${entry.value.toLocaleString()}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="h-80 pt-4">
        <ChartContainer
          config={{
            impressions: { label: "المشاهدات", color: "#29e45c" },
            clicks: { label: "النقرات", color: "#03062f" },
            conversions: { label: "التحويلات", color: "#ffde59" },
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 10, bottom: 40 }}
              barGap={8}
            >
              <defs>
                <linearGradient id="colorImpressions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#29e45c" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#29e45c" stopOpacity={0.2}/>
                </linearGradient>
                <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#03062f" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#03062f" stopOpacity={0.2}/>
                </linearGradient>
                <linearGradient id="colorConversions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffde59" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ffde59" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="name" 
                tick={{ fill: "#3e3f5f" }} 
                angle={-45}
                textAnchor="end"
                tickMargin={10}
                stroke="#e0e0e0"
              />
              <YAxis tick={{ fill: "#3e3f5f" }} stroke="#e0e0e0" />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
              <Tooltip content={renderTooltipContent} />
              <Bar 
                dataKey="impressions" 
                name="المشاهدات" 
                fill="url(#colorImpressions)" 
                radius={[4, 4, 0, 0]} 
                animationDuration={1500} 
              />
              <Bar 
                dataKey="clicks" 
                name="النقرات" 
                fill="url(#colorClicks)" 
                radius={[4, 4, 0, 0]} 
                animationDuration={1500}
                animationBegin={300}
              />
              <Bar 
                dataKey="conversions" 
                name="التحويلات" 
                fill="url(#colorConversions)" 
                radius={[4, 4, 0, 0]} 
                animationDuration={1500}
                animationBegin={600}
              />
              <Legend 
                formatter={(value) => <span className="text-xs font-medium">{value}</span>}
                wrapperStyle={{ paddingTop: 10 }}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>
      
      <div className="mt-6 p-4 border rounded-md bg-muted/20">
        <h3 className="font-semibold mb-3">معدلات التحويل حسب القناة</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {conversionRates.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className="text-sm">{item.name}</span>
              <span className={`font-bold ${
                parseFloat(item.rate) > 8 ? 'text-green-600' : 
                parseFloat(item.rate) > 5 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {item.rate}%
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-4 p-4 border rounded-md bg-blue-50 border-blue-100">
        <h3 className="font-semibold mb-3">تحليل الأداء</h3>
        <div className="space-y-2">
          <div>
            <h4 className="text-sm font-medium">أفضل أداء:</h4>
            <p className="text-sm text-muted-foreground">
              قناة {bestChannel.name} تحقق أعلى معدل تحويل بنسبة {bestChannel.conversionRate.toFixed(1)}%
            </p>
          </div>
          <div>
            <h4 className="text-sm font-medium">فرص التحسين:</h4>
            <p className="text-sm text-muted-foreground">
              قناة {worstChannel.name} تحتاج إلى تحسين معدل التحويل الذي يبلغ حالياً {worstChannel.conversionRate.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PerformanceTab;
