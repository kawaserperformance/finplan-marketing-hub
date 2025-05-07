
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import CustomTooltip from '../CustomTooltip';
import { translateKey } from '../chartUtils';
import { useIsMobile } from '@/hooks/use-mobile';

interface BarChartComponentProps {
  data: any[];
  dataKeys: string[];
  colors: string[];
  yAxisLabel: string;
  isAnimating?: boolean;
}

const BarChartComponent = ({ data, dataKeys, colors, yAxisLabel, isAnimating = false }: BarChartComponentProps) => {
  const isMobile = useIsMobile();
  
  // Adjust data for mobile view if needed
  const chartData = isMobile && data.length > 4 
    ? data.filter((_, index) => index % Math.ceil(data.length / 4) === 0 || index === data.length - 1)
    : data;
  
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData}>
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
        <Tooltip content={<CustomTooltip />} />
        <Legend 
          formatter={(value) => <span style={{ color: '#3e3f5f', fontSize: isMobile ? '0.7rem' : '0.75rem' }}>{translateKey(value)}</span>}
          wrapperStyle={{ paddingTop: isMobile ? '5px' : '10px' }}
          iconSize={isMobile ? 8 : 10}
          verticalAlign={isMobile ? "top" : "bottom"}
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
            style={{ 
              filter: 'drop-shadow(0px 2px 2px rgba(0, 0, 0, 0.1))',
              cursor: 'pointer',
            }}
            radius={[4, 4, 0, 0]}
            barSize={isMobile ? 15 : 20}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartComponent;
