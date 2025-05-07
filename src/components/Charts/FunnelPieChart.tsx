
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { colorSchemes } from './config/chartColors';

interface FunnelStageData {
  name: string;
  value: number;
  key: string;
  color?: string;
}

interface FunnelPieChartProps {
  data: FunnelStageData[];
  hasError?: boolean;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  footer?: React.ReactNode;
  colorScheme?: keyof typeof colorSchemes;
  showTooltip?: boolean;
  showLegend?: boolean;
  className?: string;
  chartSize?: number;
}

export const FunnelPieChart = ({
  data,
  hasError = false,
  title,
  subtitle,
  footer,
  colorScheme = 'funnel',
  showTooltip = true,
  showLegend = false,
  className = '',
  chartSize = 220
}: FunnelPieChartProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleMouseEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setActiveIndex(null);
  };

  const colors = colorSchemes[colorScheme];
  
  const chartData = data.map((item, index) => ({
    ...item,
    color: item.color || colors[index % colors.length]
  }));

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    value
  }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        className="text-xs font-bold"
        style={{ pointerEvents: 'none' }}
      >
        {`${value}%`}
      </text>
    );
  };

  const renderTooltipContent = ({ payload, label }: any) => {
    if (!payload || !payload.length) return null;
    
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid gap-1.5 p-2">
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center gap-2">
              <div
                className="h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="min-w-24 flex-1 font-medium text-muted-foreground">
                {entry.payload.name}
              </span>
              <span className="font-medium tabular-nums">
                {`${entry.value}%`}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Card className={`${hasError ? "border-red-500" : ""} ${className}`}>
      <CardContent className="pt-6">
        {title && <div className="mb-4">{title}</div>}
        {subtitle && <div className="text-muted-foreground text-sm mb-3">{subtitle}</div>}
        
        <div style={{ height: chartSize, marginBottom: "1.5rem" }}>
          <ChartContainer
            config={Object.fromEntries(
              chartData.map(item => [item.key, { label: item.name, color: item.color }])
            )}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomizedLabel}
                  outerRadius={chartSize / 2.7}
                  innerRadius={chartSize / 5.5}
                  fill="#8884d8"
                  dataKey="value"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      stroke={hasError ? "#ef4444" : "#fff"}
                      strokeWidth={activeIndex === index ? 2 : 1}
                    />
                  ))}
                </Pie>
                {showTooltip && (
                  <Tooltip content={renderTooltipContent} />
                )}
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        
        {footer && <div>{footer}</div>}
      </CardContent>
    </Card>
  );
};
