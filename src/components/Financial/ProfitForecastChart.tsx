
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';

interface ProfitForecastChartProps {
  data: Array<{
    month: string;
    profit: number;
    revenue: number;
    costs: number;
  }>;
  title?: string;
}

const ProfitForecastChart: React.FC<ProfitForecastChartProps> = ({
  data,
  title = 'توقعات الربح'
}) => {
  const { format: formatCurrency } = useCurrencyFormat();
  
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>
          توقعات الإيرادات والتكاليف والأرباح على مدار الأشهر القادمة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => formatCurrency(value)} />
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                name="الإيرادات"
                stroke="#29e45c"
                activeDot={{ r: 8 }}
              />
              <Line 
                type="monotone" 
                dataKey="costs" 
                name="التكاليف" 
                stroke="#ff4d4f" 
              />
              <Line 
                type="monotone" 
                dataKey="profit" 
                name="الربح" 
                stroke="#03062f" 
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfitForecastChart;
