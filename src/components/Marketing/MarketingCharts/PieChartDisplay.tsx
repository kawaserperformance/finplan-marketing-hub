
import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

interface PieChartDisplayProps {
  data: {
    name: string;
    value: number;
    color: string;
    key: string;
  }[];
  hasError?: boolean;
}

const PieChartDisplay = ({ data, hasError = false }: PieChartDisplayProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleMouseEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setActiveIndex(null);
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
    <ChartContainer
      config={{
        tofu: { label: "أعلى القمع (TOFU)", color: "#29e45c" },
        mofu: { label: "منتصف القمع (MOFU)", color: "#03062f" },
        bofu: { label: "أسفل القمع (BOFU)", color: "#ffde59" },
      }}
      className="h-full w-full"
    >
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={90}
              innerRadius={50}
              fill="#8884d8"
              dataKey="value"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              animationDuration={1500}
              animationBegin={0}
              animationEasing="ease-out"
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  stroke={hasError ? "#ef4444" : "#fff"}
                  strokeWidth={activeIndex === index ? 2 : 1}
                  style={{
                    filter: activeIndex === index ? 'drop-shadow(0px 0px 4px rgba(0, 0, 0, 0.3))' : 'none',
                    cursor: 'pointer',
                    transition: 'filter 0.3s'
                  }}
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
      </div>
    </ChartContainer>
  );
};

export default PieChartDisplay;
