
import React from 'react';
import { ChartContainer } from "@/components/ui/chart";
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface ChartDataItem {
  month: string;
  budget: number;
  revenue: number;
  profit: number;
  roi: number;
}

interface ROIChartSectionProps {
  chartData: ChartDataItem[];
}

const ROIChartSection = ({ chartData }: ROIChartSectionProps) => {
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
                {entry.name === "budget" ? "الميزانية" : entry.name === "revenue" ? "الإيرادات" : "الربح"}
              </span>
              <span className="font-medium tabular-nums">
                {`${entry.value.toLocaleString()} ريال`}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="h-80">
      <ChartContainer
        config={{
          budget: { label: "الميزانية", color: "#03062f" },
          revenue: { label: "الإيرادات", color: "#29e45c" },
          profit: { label: "الربح", color: "#ffde59" },
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
          >
            <defs>
              <linearGradient id="colorBudget" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#03062f" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#03062f" stopOpacity={0.2}/>
              </linearGradient>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#29e45c" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#29e45c" stopOpacity={0.2}/>
              </linearGradient>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ffde59" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#ffde59" stopOpacity={0.2}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis 
              dataKey="month" 
              tick={{ fill: "#3e3f5f", fontSize: 12 }}
              stroke="#e0e0e0"
            />
            <YAxis 
              tick={{ fill: "#3e3f5f", fontSize: 12 }}
              stroke="#e0e0e0"
            />
            <Tooltip content={renderTooltipContent} />
            <Line 
              type="monotone" 
              dataKey="budget" 
              name="الميزانية" 
              stroke="var(--color-budget)" 
              strokeWidth={3} 
              activeDot={{ r: 8, strokeWidth: 2, stroke: 'white' }} 
              dot={{ stroke: 'var(--color-budget)', strokeWidth: 2, fill: 'white', r: 4 }}
              animationDuration={1500}
            />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              name="الإيرادات" 
              stroke="var(--color-revenue)" 
              strokeWidth={3} 
              activeDot={{ r: 8, strokeWidth: 2, stroke: 'white' }} 
              dot={{ stroke: 'var(--color-revenue)', strokeWidth: 2, fill: 'white', r: 4 }}
              animationDuration={1500}
              animationBegin={300}
            />
            <Line 
              type="monotone" 
              dataKey="profit" 
              name="الربح" 
              stroke="var(--color-profit)" 
              strokeWidth={3} 
              activeDot={{ r: 8, strokeWidth: 2, stroke: 'white' }} 
              dot={{ stroke: 'var(--color-profit)', strokeWidth: 2, fill: 'white', r: 4 }}
              animationDuration={1500}
              animationBegin={600}
            />
            <Legend 
              formatter={(value) => <span className="text-xs font-medium">{value}</span>}
              wrapperStyle={{ paddingTop: 20 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
};

export default ROIChartSection;
