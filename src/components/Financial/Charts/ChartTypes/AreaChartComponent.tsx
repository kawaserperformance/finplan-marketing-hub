
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend, Tooltip, ResponsiveContainer, Line, ComposedChart } from 'recharts';
import CustomTooltip from '../CustomTooltip';
import { translateKey } from '../chartUtils';
import { useIsMobile } from '@/hooks/use-mobile';

interface AreaChartComponentProps {
  data: any[];
  dataKeys: string[];
  colors: string[];
  yAxisLabel: string;
  isAnimating?: boolean;
  allowZoom?: boolean;
  tooltipFormatter?: (value: any) => string;
  type?: 'area' | 'line';
}

const AreaChartComponent = ({ 
  data, 
  dataKeys, 
  colors, 
  yAxisLabel, 
  isAnimating = false,
  allowZoom = false,
  tooltipFormatter,
  type = 'area'
}: AreaChartComponentProps) => {
  // Choose the chart component based on type
  const ChartComponent = type === 'line' ? ComposedChart : AreaChart;
  const isMobile = useIsMobile();
  
  // Adjust data for mobile view if needed
  const chartData = isMobile && data.length > 5 
    ? data.filter((_, index) => index % Math.ceil(data.length / 5) === 0 || index === data.length - 1)
    : data;
  
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ChartComponent data={chartData}>
        <defs>
          {dataKeys.map((key, index) => (
            <linearGradient key={`gradient-${key}`} id={`color-${key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors[index % colors.length]} stopOpacity={0.8}/>
              <stop offset="95%" stopColor={colors[index % colors.length]} stopOpacity={0.2}/>
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="name" 
          tick={{ fill: '#3e3f5f', fontSize: isMobile ? 10 : 12 }} 
          axisLine={{ stroke: '#e0e0e0' }}
          interval={isMobile ? "preserveStartEnd" : 0}
          tickMargin={5}
        />
        <YAxis 
          label={yAxisLabel && !isMobile ? { value: yAxisLabel, angle: -90, position: 'insideLeft', style: { fill: '#3e3f5f' } } : undefined} 
          tick={{ fill: '#3e3f5f', fontSize: isMobile ? 10 : 12 }}
          axisLine={{ stroke: '#e0e0e0' }}
          tickFormatter={isMobile ? (value) => value >= 1000 ? `${(value / 1000).toFixed(0)}k` : value : undefined}
        />
        <Tooltip content={<CustomTooltip formatter={tooltipFormatter} />} />
        <Legend 
          formatter={(value) => <span style={{ color: '#3e3f5f', fontSize: isMobile ? '0.7rem' : '0.75rem' }}>{translateKey(value)}</span>}
          wrapperStyle={{ paddingTop: isMobile ? '5px' : '10px' }}
          iconSize={isMobile ? 8 : 10}
        />
        {dataKeys.map((key, index) => (
          type === 'line' ? (
            <Line 
              key={key} 
              type="monotone" 
              dataKey={key} 
              stroke={colors[index % colors.length]} 
              name={translateKey(key)}
              animationDuration={isAnimating ? 1200 : 0}
              animationBegin={0}
              isAnimationActive={true}
              dot={isMobile ? false : { r: 3 }}
              strokeWidth={isMobile ? 1.5 : 2}
            />
          ) : (
            <Area 
              key={key} 
              type="monotone" 
              dataKey={key} 
              stackId="1"
              stroke={colors[index % colors.length]} 
              fill={`url(#color-${key})`}
              name={translateKey(key)}
              animationDuration={isAnimating ? 1200 : 0}
              animationBegin={0}
              isAnimationActive={true}
              dot={isMobile ? false : { r: 3 }}
              strokeWidth={isMobile ? 1.5 : 2}
            />
          )
        ))}
      </ChartComponent>
    </ResponsiveContainer>
  );
};

export default AreaChartComponent;
