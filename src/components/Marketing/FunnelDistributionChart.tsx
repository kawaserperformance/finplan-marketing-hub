
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

interface FunnelDistributionChartProps {
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
  onFunnelPercentageChange?: (stage: string, value: number) => void;
  readOnly?: boolean;
  hasError?: boolean;
}

export const FunnelDistributionChart = ({ 
  tofuPercentage, 
  mofuPercentage, 
  bofuPercentage,
  onFunnelPercentageChange,
  readOnly = false,
  hasError = false
}: FunnelDistributionChartProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  
  const data = [
    { name: 'أعلى القمع (TOFU)', value: tofuPercentage, color: '#29e45c', key: 'tofu' },
    { name: 'منتصف القمع (MOFU)', value: mofuPercentage, color: '#03062f', key: 'mofu' },
    { name: 'أسفل القمع (BOFU)', value: bofuPercentage, color: '#ffde59', key: 'bofu' }
  ];
  
  const handleMouseEnter = (data: any, index: number) => {
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setActiveIndex(null);
  };

  const updateFunnelPercentage = (stage: string, value: number) => {
    if (onFunnelPercentageChange) {
      onFunnelPercentageChange(stage, value);
    }
  };

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({ 
    cx, 
    cy, 
    midAngle, 
    innerRadius, 
    outerRadius, 
    percent, 
    index,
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

  return (
    <Card className={hasError ? "border-red-500" : ""}>
      <CardContent className="pt-6">
        <div className="h-64 mb-6">
          <ChartContainer
            config={{
              tofu: { label: "أعلى القمع (TOFU)", color: "#29e45c" },
              mofu: { label: "منتصف القمع (MOFU)", color: "#03062f" },
              bofu: { label: "أسفل القمع (BOFU)", color: "#ffde59" },
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomizedLabel}
                  outerRadius={80}
                  innerRadius={40}
                  fill="#8884d8"
                  dataKey="value"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color}
                      stroke={hasError ? "#ef4444" : "#fff"}
                      strokeWidth={activeIndex === index ? 2 : 1}
                    />
                  ))}
                </Pie>
                <ChartTooltip
                  content={
                    <ChartTooltipContent 
                      formatter={(value, name, props) => [
                        `${value}%`, 
                        props.payload.name
                      ]}
                    />
                  }
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>

        {!readOnly && onFunnelPercentageChange && (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="tofu_percentage">أعلى القمع (TOFU)</Label>
                <span>{tofuPercentage}%</span>
              </div>
              <Input
                id="tofu_percentage"
                type="range"
                min="0"
                max="100"
                value={tofuPercentage}
                className="h-2"
                onChange={(e) => updateFunnelPercentage('tofu', parseInt(e.target.value))}
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="mofu_percentage">منتصف القمع (MOFU)</Label>
                <span>{mofuPercentage}%</span>
              </div>
              <Input
                id="mofu_percentage"
                type="range"
                min="0"
                max="100"
                value={mofuPercentage}
                className="h-2"
                onChange={(e) => updateFunnelPercentage('mofu', parseInt(e.target.value))}
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="bofu_percentage">أسفل القمع (BOFU)</Label>
                <span>{bofuPercentage}%</span>
              </div>
              <Input
                id="bofu_percentage"
                type="range"
                min="0"
                max="100"
                value={bofuPercentage}
                className="h-2"
                onChange={(e) => updateFunnelPercentage('bofu', parseInt(e.target.value))}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
