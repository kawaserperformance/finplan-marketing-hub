
import React from 'react';
import { Bar, ComposedChart, CartesianGrid, Legend, ResponsiveContainer, XAxis, YAxis, Line, Tooltip } from "recharts";
import { ChartContainer } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import { CostAnalysisDataItem } from './types';
import { getBestValueChannel, getMostExpensiveChannel, safeToFixed } from './helpers';
import { ChannelPerformanceData } from './types';

interface CostsTabProps {
  costAnalysisData: CostAnalysisDataItem[];
  chartData: ChannelPerformanceData[];
}

const CostsTab = ({ costAnalysisData, chartData }: CostsTabProps) => {
  const bestValueChannel = getBestValueChannel(chartData);
  const mostExpensiveChannel = getMostExpensiveChannel(chartData);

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
                {entry.name === "costPerClick" ? "تكلفة النقرة" : 
                 entry.name === "costPerConversion" ? "تكلفة التحويل" : "معدل التحويل"}
              </span>
              <span className="font-medium tabular-nums">
                {typeof entry.value === 'number' ? 
                  (entry.name === "conversionRate" ? 
                   `${entry.value.toFixed(1)}%` : `${entry.value.toFixed(2)} ريال`) : 
                  `${entry.value}`}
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
            costPerClick: { label: "تكلفة النقرة", color: "#0ea5e9" },
            costPerConversion: { label: "تكلفة التحويل", color: "#f97316" },
            conversionRate: { label: "معدل التحويل", color: "#29e45c" }
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={costAnalysisData}
              margin={{ top: 10, right: 10, left: 10, bottom: 40 }}
            >
              <defs>
                <linearGradient id="colorCPC" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                </linearGradient>
                <linearGradient id="colorCPA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0.2}/>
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
              <YAxis yAxisId="left" tick={{ fill: "#3e3f5f" }} stroke="#e0e0e0" />
              <YAxis yAxisId="right" orientation="right" tick={{ fill: "#3e3f5f" }} stroke="#e0e0e0" />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
              <Tooltip content={renderTooltipContent} />
              <Bar 
                yAxisId="left" 
                dataKey="costPerClick" 
                name="تكلفة النقرة" 
                fill="url(#colorCPC)" 
                radius={[4, 4, 0, 0]} 
                animationDuration={1500}
              />
              <Bar 
                yAxisId="left" 
                dataKey="costPerConversion" 
                name="تكلفة التحويل" 
                fill="url(#colorCPA)" 
                radius={[4, 4, 0, 0]} 
                animationDuration={1500}
                animationBegin={300}
              />
              <Line 
                yAxisId="right" 
                type="monotone" 
                dataKey="conversionRate" 
                name="معدل التحويل" 
                stroke="var(--color-conversionRate)" 
                strokeWidth={3}
                dot={{ stroke: 'var(--color-conversionRate)', strokeWidth: 2, fill: 'white', r: 4 }}
                animationDuration={1500}
                animationBegin={600}
              />
              <Legend formatter={(value) => <span className="text-xs font-medium">{value}</span>} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>
      
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border rounded-md bg-muted/20">
          <h3 className="font-semibold mb-3">تحليل التكلفة</h3>
          <div className="space-y-3">
            <div>
              <h4 className="text-sm font-medium">أفضل قيمة:</h4>
              <div className="flex justify-between mt-1">
                <span className="text-sm">{bestValueChannel.name}</span>
                <Badge variant="outline" className="text-green-600 bg-green-50">
                  {safeToFixed(bestValueChannel.costPerConversion)} ريال/تحويل
                </Badge>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium">الأعلى تكلفة:</h4>
              <div className="flex justify-between mt-1">
                <span className="text-sm">{mostExpensiveChannel.name}</span>
                <Badge variant="outline" className="text-red-600 bg-red-50">
                  {safeToFixed(mostExpensiveChannel.costPerConversion)} ريال/تحويل
                </Badge>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4 border rounded-md bg-blue-50 border-blue-100">
          <h3 className="font-semibold mb-3">توصيات تحسين التكلفة</h3>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>
              <span className="font-medium">تحسين استهداف الإعلانات:</span>{' '}
              <span className="text-muted-foreground">التركيز على الفئات الأكثر استجابة لتحسين معدلات التحويل.</span>
            </li>
            <li>
              <span className="font-medium">إعادة توزيع الميزانية:</span>{' '}
              <span className="text-muted-foreground">زيادة الاستثمار في القنوات ذات التكلفة الأقل للتحويل.</span>
            </li>
            <li>
              <span className="font-medium">تحسين منصات الهبوط:</span>{' '}
              <span className="text-muted-foreground">تطوير صفحات الهبوط لزيادة معدلات التحويل وخفض التكلفة.</span>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default CostsTab;
