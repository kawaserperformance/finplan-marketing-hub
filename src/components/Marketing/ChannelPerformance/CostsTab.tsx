
import React from 'react';
import { Bar, ComposedChart, CartesianGrid, Legend, ResponsiveContainer, XAxis, YAxis, Line } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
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
              <XAxis 
                dataKey="name" 
                tick={{ fill: "#3e3f5f" }} 
                angle={-45}
                textAnchor="end"
                tickMargin={10}
              />
              <YAxis yAxisId="left" tick={{ fill: "#3e3f5f" }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fill: "#3e3f5f" }} />
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <ChartTooltip
                content={
                  <ChartTooltipContent formatter={(value, name) => {
                    if (typeof value === 'number') {
                      return [
                        name === "conversionRate" ? `${value.toFixed(1)}%` : `${value.toFixed(2)} ريال`,
                        name === "costPerClick" ? "تكلفة النقرة" : name === "costPerConversion" ? "تكلفة التحويل" : "معدل التحويل"
                      ];
                    } 
                    return [
                      `${value}`,
                      name === "costPerClick" ? "تكلفة النقرة" : name === "costPerConversion" ? "تكلفة التحويل" : "معدل التحويل"
                    ];
                  }}/>
                }
              />
              <Bar yAxisId="left" dataKey="costPerClick" name="تكلفة النقرة" fill="var(--color-costPerClick)" radius={[4, 4, 0, 0]} />
              <Bar yAxisId="left" dataKey="costPerConversion" name="تكلفة التحويل" fill="var(--color-costPerConversion)" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="conversionRate" name="معدل التحويل" stroke="var(--color-conversionRate)" strokeWidth={2} />
              <Legend formatter={(value) => <span>{value}</span>} />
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
                <Badge variant="outline" className="text-green-600">
                  {safeToFixed(bestValueChannel.costPerConversion)} ريال/تحويل
                </Badge>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium">الأعلى تكلفة:</h4>
              <div className="flex justify-between mt-1">
                <span className="text-sm">{mostExpensiveChannel.name}</span>
                <Badge variant="outline" className="text-red-600">
                  {safeToFixed(mostExpensiveChannel.costPerConversion)} ريال/تحويل
                </Badge>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4 border rounded-md bg-blue-50">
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
