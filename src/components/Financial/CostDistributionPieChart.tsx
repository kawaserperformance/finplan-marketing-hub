
import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { CostBreakdown } from './types';
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';

interface CostDistributionPieChartProps {
  costBreakdown: CostBreakdown;
  title?: string;
}

const CostDistributionPieChart: React.FC<CostDistributionPieChartProps> = ({
  costBreakdown,
  title = 'توزيع التكاليف'
}) => {
  const { format: formatCurrency } = useCurrencyFormat();
  
  // تحويل بيانات التكلفة إلى نموذج مناسب للرسم البياني
  const chartData = useMemo(() => {
    const data = [
      { name: 'الإيجار', value: costBreakdown.rent },
      { name: 'المرافق', value: costBreakdown.utilities },
      { name: 'الرواتب', value: costBreakdown.salaries },
      { name: 'التسويق', value: costBreakdown.marketing },
      { name: 'أخرى', value: costBreakdown.other },
    ].filter(item => item.value > 0);
    
    // إضافة نسبة مئوية إلى البيانات
    const total = data.reduce((sum, item) => sum + item.value, 0);
    return data.map(item => ({
      ...item,
      percentage: total > 0 ? ((item.value / total) * 100).toFixed(1) : 0
    }));
  }, [costBreakdown]);
  
  const COLORS = ['#29e45c', '#03062f', '#ffde59', '#c60c0c', '#c1c1cb'];
  
  // حساب التكلفة الإجمالية
  const totalCost = useMemo(() => {
    return Object.values(costBreakdown).reduce((sum, cost) => sum + cost, 0);
  }, [costBreakdown]);

  if (chartData.length === 0) {
    return null;
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>
          التكلفة الإجمالية: {formatCurrency(totalCost)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                label={({ name, percentage }) => `${name}: ${percentage}%`}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-2">
          {chartData.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <div className="flex items-center">
                <div 
                  className="w-4 h-4 ml-2 rounded-sm" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }} 
                />
                <span className="text-sm">{item.name}</span>
              </div>
              <div className="text-sm font-medium">
                {formatCurrency(item.value)} ({item.percentage}%)
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default CostDistributionPieChart;
