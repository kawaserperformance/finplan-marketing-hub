
import React, { useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  LineChart as RechartsLineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { exportChartAsImage } from '@/utils/chartExport';
import { toast } from 'sonner';

interface ProfitTrendChartProps {
  profitTrendData: Array<{
    month: string;
    profit: number;
  }>;
}

const ProfitTrendChart = ({ profitTrendData }: ProfitTrendChartProps) => {
  const chartId = 'profit-trend-chart';

  const handleExportChart = () => {
    exportChartAsImage(chartId, 'توقعات-الأرباح');
    toast.success('تم تصدير الرسم البياني بنجاح');
  };

  return (
    <Card className="bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row justify-between items-start">
        <div className="space-y-1.5">
          <div className="flex items-center space-x-2 space-x-reverse">
            <LineChart className="h-5 w-5 text-primary" />
            <CardTitle>توقعات الأرباح الشهرية</CardTitle>
          </div>
          <CardDescription className="text-base">
            تحليل توقعات الربح الشهري على مدار السنة
          </CardDescription>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="text-xs flex items-center gap-1"
          onClick={handleExportChart}
        >
          <Download className="h-3.5 w-3.5" />
          تصدير
        </Button>
      </CardHeader>
      <CardContent>
        <div className="h-[350px]" id={chartId}>
          <ResponsiveContainer width="100%" height="100%">
            <RechartsLineChart 
              data={profitTrendData} 
              margin={{ top: 20, right: 30, left: 30, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#29e45c" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#29e45c" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="month" 
                tick={{ fill: '#3e3f5f' }}
                axisLine={{ stroke: '#e0e0e0' }}
              />
              <YAxis 
                label={{ value: 'الربح (ريال)', angle: -90, position: 'insideLeft', style: { fill: '#3e3f5f' } }} 
                tickFormatter={(value) => `${(value/1000).toFixed(0)}ك`} 
                tick={{ fill: '#3e3f5f' }}
                axisLine={{ stroke: '#e0e0e0' }}
              />
              <Tooltip 
                formatter={(value) => `${value.toLocaleString()} ريال`} 
                labelFormatter={(label) => `شهر: ${label}`}
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e0e0e0',
                  borderRadius: '6px',
                  padding: '10px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="profit" 
                name="الربح" 
                stroke="#29e45c" 
                strokeWidth={3}
                activeDot={{ r: 8, fill: '#29e45c', stroke: 'white', strokeWidth: 2 }} 
                dot={{ r: 4, strokeWidth: 2, fill: 'white', stroke: '#29e45c' }}
                isAnimationActive={true}
                animationDuration={1500}
                animationBegin={0}
                fill="url(#colorProfit)"
              />
            </RechartsLineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfitTrendChart;
