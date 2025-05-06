
import React from 'react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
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
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <ChartTooltip
              content={
                <ChartTooltipContent formatter={(value, name) => [
                  `${value.toLocaleString()} ريال`,
                  name === "budget" ? "الميزانية" : name === "revenue" ? "الإيرادات" : "الربح"
                ]}/>
              }
            />
            <Line type="monotone" dataKey="budget" name="الميزانية" stroke="var(--color-budget)" strokeWidth={2} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="revenue" name="الإيرادات" stroke="var(--color-revenue)" strokeWidth={2} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="profit" name="الربح" stroke="var(--color-profit)" strokeWidth={2} activeDot={{ r: 8 }} />
            <Legend formatter={(value) => <span>{value}</span>} />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
};

export default ROIChartSection;
