
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart } from "lucide-react";
import { 
  LineChart as RechartsLineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface ProfitTrendChartProps {
  profitTrendData: Array<{
    month: string;
    profit: number;
  }>;
}

const ProfitTrendChart = ({ profitTrendData }: ProfitTrendChartProps) => {
  return (
    <Card className="bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <LineChart className="h-5 w-5 text-primary" />
          <CardTitle>توقعات الأرباح الشهرية</CardTitle>
        </div>
        <CardDescription className="text-base">
          تحليل توقعات الربح الشهري على مدار السنة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsLineChart data={profitTrendData} margin={{ top: 20, right: 30, left: 30, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis 
                label={{ value: 'الربح (ريال)', angle: -90, position: 'insideLeft' }} 
                tickFormatter={(value) => `${(value/1000).toFixed(0)}ك`} 
              />
              <Tooltip formatter={(value) => `${value.toLocaleString()} ريال`} />
              <Line 
                type="monotone" 
                dataKey="profit" 
                name="الربح" 
                stroke="#29e45c" 
                strokeWidth={3}
                activeDot={{ r: 8 }} 
              />
            </RechartsLineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfitTrendChart;
