
import React from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { ChannelPerformanceData, ConversionRateItem } from './types';
import { getBestPerformingChannel, getWorstPerformingChannel } from './helpers';

interface PerformanceTabProps {
  chartData: ChannelPerformanceData[];
  conversionRates: ConversionRateItem[];
}

const PerformanceTab = ({ chartData, conversionRates }: PerformanceTabProps) => {
  const bestChannel = getBestPerformingChannel(chartData);
  const worstChannel = getWorstPerformingChannel(chartData);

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
              <XAxis 
                dataKey="name" 
                tick={{ fill: "#3e3f5f" }} 
                angle={-45}
                textAnchor="end"
                tickMargin={10}
              />
              <YAxis tick={{ fill: "#3e3f5f" }} />
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <ChartTooltip
                content={
                  <ChartTooltipContent formatter={(value, name) => [
                    `${value.toLocaleString()}`,
                    name === "impressions" ? "مشاهدات" : name === "clicks" ? "نقرات" : "تحويلات"
                  ]}/>
                }
              />
              <Bar dataKey="impressions" name="المشاهدات" fill="var(--color-impressions)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="clicks" name="النقرات" fill="var(--color-clicks)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="conversions" name="التحويلات" fill="var(--color-conversions)" radius={[4, 4, 0, 0]} />
              <Legend formatter={(value) => <span>{value}</span>} />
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
      
      <div className="mt-4 p-4 border rounded-md bg-blue-50">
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
