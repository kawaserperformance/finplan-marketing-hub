
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import CustomTooltip from '../CustomTooltip';
import { translateKey } from '../chartUtils';

interface BarChartComponentProps {
  data: any[];
  dataKeys: string[];
  colors: string[];
  yAxisLabel: string;
  isAnimating?: boolean;
}

const BarChartComponent = ({ data, dataKeys, colors, yAxisLabel, isAnimating = false }: BarChartComponentProps) => {
  return (
    <BarChart data={data}>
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
      <Tooltip content={<CustomTooltip />} />
      <Legend 
        formatter={(value) => <span style={{ color: '#3e3f5f' }}>{translateKey(value)}</span>}
        wrapperStyle={{ paddingTop: '10px' }}
      />
      {dataKeys.map((key, index) => (
        <Bar 
          key={key} 
          dataKey={key} 
          fill={colors[index % colors.length]} 
          name={translateKey(key)}
          animationDuration={isAnimating ? 1000 : 0}
          animationBegin={0}
          isAnimationActive={true}
          className="hover:opacity-80 transition-opacity"
          // Enhanced hover effect using CSS
          style={{ 
            filter: 'drop-shadow(0px 2px 2px rgba(0, 0, 0, 0.1))',
            cursor: 'pointer',
          }}
          radius={[4, 4, 0, 0]} // Rounded tops
        />
      ))}
    </BarChart>
  );
};

export default BarChartComponent;
