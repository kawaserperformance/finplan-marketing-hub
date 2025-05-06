
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import CustomTooltip from '../CustomTooltip';
import { translateKey } from '../chartUtils';

interface LineChartComponentProps {
  data: any[];
  dataKeys: string[];
  colors: string[];
  yAxisLabel: string;
}

const LineChartComponent = ({ data, dataKeys, colors, yAxisLabel }: LineChartComponentProps) => {
  return (
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
      <Tooltip content={<CustomTooltip />} />
      <Legend />
      {dataKeys.map((key, index) => (
        <Line 
          key={key} 
          type="monotone" 
          dataKey={key} 
          stroke={colors[index % colors.length]} 
          name={translateKey(key)} 
        />
      ))}
    </LineChart>
  );
};

export default LineChartComponent;
