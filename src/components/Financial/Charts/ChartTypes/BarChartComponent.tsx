
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import CustomTooltip from '../CustomTooltip';
import { translateKey } from '../chartUtils';

interface BarChartComponentProps {
  data: any[];
  dataKeys: string[];
  colors: string[];
  yAxisLabel: string;
}

const BarChartComponent = ({ data, dataKeys, colors, yAxisLabel }: BarChartComponentProps) => {
  return (
    <BarChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
      <Tooltip content={<CustomTooltip />} />
      <Legend />
      {dataKeys.map((key, index) => (
        <Bar 
          key={key} 
          dataKey={key} 
          fill={colors[index % colors.length]} 
          name={translateKey(key)}
        />
      ))}
    </BarChart>
  );
};

export default BarChartComponent;
