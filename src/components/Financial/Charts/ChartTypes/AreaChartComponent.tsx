
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import CustomTooltip from '../CustomTooltip';
import { translateKey } from '../chartUtils';

interface AreaChartComponentProps {
  data: any[];
  dataKeys: string[];
  colors: string[];
  yAxisLabel: string;
}

const AreaChartComponent = ({ data, dataKeys, colors, yAxisLabel }: AreaChartComponentProps) => {
  return (
    <AreaChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
      <Tooltip content={<CustomTooltip />} />
      <Legend />
      {dataKeys.map((key, index) => (
        <Area 
          key={key} 
          type="monotone" 
          dataKey={key} 
          stackId="1"
          fill={colors[index % colors.length]} 
          stroke={colors[index % colors.length]} 
          name={translateKey(key)}
        />
      ))}
    </AreaChart>
  );
};

export default AreaChartComponent;
