
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import CustomTooltip from '../CustomTooltip';
import { translateKey } from '../chartUtils';
import { useIsMobile } from '@/hooks/use-mobile';

interface AreaChartComponentProps {
  data: any[];
  dataKeys: string[];
  colors: string[];
  yAxisLabel: string;
  isAnimating?: boolean;
}

const AreaChartComponent = ({ data, dataKeys, colors, yAxisLabel, isAnimating = false }: AreaChartComponentProps) => {
  const isMobile = useIsMobile();
  
  // تعديل البيانات للعرض على شاشات الجوال
  const chartData = isMobile && data.length > 4 
    ? data.filter((_, index) => index % Math.ceil(data.length / 4) === 0 || index === data.length - 1)
    : data;
  
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={chartData}>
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
          <Area 
            key={key} 
            type="monotone" 
            dataKey={key} 
            stroke={colors[index % colors.length]} 
            fill={colors[index % colors.length]} 
            name={translateKey(key)}
            fillOpacity={0.2}
            animationDuration={isAnimating === true ? 1000 : 0}
            animationBegin={0}
            isAnimationActive={true}
            strokeWidth={1.5}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default AreaChartComponent;
