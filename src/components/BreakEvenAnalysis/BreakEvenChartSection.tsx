
import React from 'react';
import { useBreakEven } from '@/contexts/BreakEvenContext';
import { Card } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { generateBreakEvenChartData } from '@/utils/breakEvenUtils';

export const BreakEvenChartSection = () => {
  const { breakEvenData, breakEvenPoint } = useBreakEven();
  const { fixedCosts, unitPrice, unitVariableCost } = breakEvenData;
  
  const chartData = generateBreakEvenChartData(
    breakEvenPoint, 
    fixedCosts, 
    unitPrice, 
    unitVariableCost
  );

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background p-3 border rounded-md shadow-md">
          <p className="font-medium">{`${label} وحدة`}</p>
          <p className="text-sm text-primary">{`الإيرادات: ${payload[0].value.toLocaleString()} ريال`}</p>
          <p className="text-sm text-secondary">{`التكاليف: ${payload[1].value.toLocaleString()} ريال`}</p>
          {payload[2] && <p className="text-sm text-amber-500">{`الربح: ${payload[2].value.toLocaleString()} ريال`}</p>}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="p-4">
      <h3 className="text-lg font-medium mb-4">الرسم البياني لنقطة التعادل</h3>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#29e45c" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#29e45c" stopOpacity={0.2} />
              </linearGradient>
              <linearGradient id="colorCosts" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#03062f" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#03062f" stopOpacity={0.2} />
              </linearGradient>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ffde59" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#ffde59" stopOpacity={0.2} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="units" label={{ value: 'عدد الوحدات', position: 'insideBottom', offset: -5 }} />
            <YAxis label={{ value: 'ريال', angle: -90, position: 'insideLeft' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <ReferenceLine 
              x={breakEvenPoint} 
              stroke="red" 
              strokeDasharray="3 3" 
              label={{ value: 'نقطة التعادل', position: 'top', fill: 'red' }} 
            />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              name="الإيرادات"
              stroke="#29e45c" 
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
            />
            <Area 
              type="monotone" 
              dataKey="costs" 
              name="التكاليف"
              stroke="#03062f" 
              fillOpacity={1} 
              fill="url(#colorCosts)" 
            />
            <Area 
              type="monotone" 
              dataKey="profit" 
              name="الربح"
              stroke="#ffde59" 
              fillOpacity={1} 
              fill="url(#colorProfit)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
