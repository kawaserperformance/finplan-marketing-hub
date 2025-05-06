
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend, Tooltip, ResponsiveContainer, Line, ComposedChart } from 'recharts';
import CustomTooltip from '../CustomTooltip';
import { translateKey } from '../chartUtils';

interface AreaChartComponentProps {
  data: any[];
  dataKeys: string[];
  colors: string[];
  yAxisLabel: string;
  isAnimating?: boolean;
  allowZoom?: boolean;
  tooltipFormatter?: (value: any) => string;
  type?: 'area' | 'line'; // Add this new prop to support different chart types
}

const AreaChartComponent = ({ 
  data, 
  dataKeys, 
  colors, 
  yAxisLabel, 
  isAnimating = false,
  allowZoom = false,
  tooltipFormatter,
  type = 'area' // Default to area chart
}: AreaChartComponentProps) => {
  // Choose the chart component based on type
  const ChartComponent = type === 'line' ? ComposedChart : AreaChart;
  
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ChartComponent data={data}>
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
          tick={{ fill: '#3e3f5f' }} 
          axisLine={{ stroke: '#e0e0e0' }}
        />
        <YAxis 
          label={{ value: yAxisLabel, angle: -90, position: 'insideLeft', style: { fill: '#3e3f5f' } }} 
          tick={{ fill: '#3e3f5f' }}
          axisLine={{ stroke: '#e0e0e0' }}
        />
        <Tooltip content={<CustomTooltip formatter={tooltipFormatter} />} />
        <Legend 
          formatter={(value) => <span style={{ color: '#3e3f5f' }}>{translateKey(value)}</span>}
          wrapperStyle={{ paddingTop: '10px' }}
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
            />
          )
        ))}
      </ChartComponent>
    </ResponsiveContainer>
  );
};

export default AreaChartComponent;
