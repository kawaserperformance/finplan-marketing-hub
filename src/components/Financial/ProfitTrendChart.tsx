
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProfitTrendChartProps {
  profitTrendData: Array<{
    month: string;
    profit: number;
  }>;
  formatCurrency: (value: number) => string;
}

const ProfitTrendChart: React.FC<ProfitTrendChartProps> = ({
  profitTrendData,
  formatCurrency
}) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">اتجاهات الربح</CardTitle>
        <CardDescription>
          تطور الأرباح الشهرية المتوقعة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={profitTrendData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#29e45c" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#29e45c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => formatCurrency(value)} />
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
              <Area
                type="monotone"
                dataKey="profit"
                name="الربح"
                stroke="#29e45c"
                fillOpacity={1}
                fill="url(#colorProfit)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfitTrendChart;
