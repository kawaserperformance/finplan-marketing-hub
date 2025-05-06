
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import CustomTooltip from '../CustomTooltip';
import { translateKey } from '../chartUtils';

interface LineChartComponentProps {
  data: any[];
  dataKeys: string[];
  colors: string[];
  yAxisLabel: string;
  isAnimating?: boolean;
}

const LineChartComponent = ({ data, dataKeys, colors, yAxisLabel, isAnimating = false }: LineChartComponentProps) => {
  return (
    <LineChart data={data}>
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
        <Line 
          key={key} 
          type="monotone" 
          dataKey={key} 
          stroke={colors[index % colors.length]} 
          name={translateKey(key)} 
          strokeWidth={3}
          dot={{ r: 4, strokeWidth: 2, fill: 'white' }}
          activeDot={{ 
            r: 6, 
            stroke: colors[index % colors.length],
            strokeWidth: 2,
            fill: 'white' 
          }}
          animationDuration={isAnimating ? 1500 : 0}
          animationBegin={0}
          isAnimationActive={true}
        />
      ))}
    </LineChart>
  );
};

export default LineChartComponent;
