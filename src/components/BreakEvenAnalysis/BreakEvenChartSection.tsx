
import React, { useState } from 'react';
import { useBreakEven } from '@/contexts/BreakEvenContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, ReferenceLine, ComposedChart, Bar, Line 
} from 'recharts';
import { generateBreakEvenChartData } from '@/utils/breakEvenUtils';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

export const BreakEvenChartSection = () => {
  const { breakEvenData, breakEvenPoint } = useBreakEven();
  const { fixedCosts, unitPrice, unitVariableCost, monthlySales } = breakEvenData;
  const [chartType, setChartType] = useState<'area' | 'composed'>('area');
  
  const chartData = generateBreakEvenChartData(
    breakEvenPoint, 
    fixedCosts, 
    unitPrice, 
    unitVariableCost,
    monthlySales
  );

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background p-3 border rounded-md shadow-md">
          <p className="font-medium">{`${label} وحدة`}</p>
          <p className="text-sm text-primary">{`الإيرادات: ${payload[0].value.toLocaleString()} ريال`}</p>
          <p className="text-sm text-secondary">{`إجمالي التكاليف: ${payload[1].value.toLocaleString()} ريال`}</p>
          {chartType === 'composed' && (
            <>
              <p className="text-sm text-amber-500">{`التكاليف الثابتة: ${payload[3].value.toLocaleString()} ريال`}</p>
              <p className="text-sm text-purple-500">{`التكاليف المتغيرة: ${payload[4].value.toLocaleString()} ريال`}</p>
            </>
          )}
          {payload[2] && payload[2].value > 0 && (
            <p className="text-sm text-green-600">{`الربح: ${payload[2].value.toLocaleString()} ريال`}</p>
          )}
          {chartType === 'composed' && payload[5] && payload[5].value > 0 && (
            <p className="text-sm text-red-600">{`الخسارة: ${payload[5].value.toLocaleString()} ريال`}</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="p-4">
      <CardHeader className="pb-2 pt-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <CardTitle>الرسم البياني لنقطة التعادل</CardTitle>
          <Tabs value={chartType} onValueChange={(val) => setChartType(val as 'area' | 'composed')}>
            <TabsList className="grid grid-cols-2">
              <TabsTrigger value="area">رسم بياني بسيط</TabsTrigger>
              <TabsTrigger value="composed">رسم بياني متقدم</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <TabsContent value="area" className="mt-0 h-full">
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
                {monthlySales > 0 && (
                  <ReferenceLine 
                    x={monthlySales} 
                    stroke="#ffde59" 
                    strokeDasharray="3 3" 
                    label={{ value: 'المبيعات الحالية', position: 'bottom', fill: '#ffde59' }} 
                  />
                )}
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
          </TabsContent>
          
          <TabsContent value="composed" className="mt-0 h-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
              >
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
                {monthlySales > 0 && (
                  <ReferenceLine 
                    x={monthlySales} 
                    stroke="#ffde59" 
                    strokeDasharray="3 3" 
                    label={{ value: 'المبيعات الحالية', position: 'bottom', fill: '#ffde59' }} 
                  />
                )}
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  name="الإيرادات"
                  stroke="#29e45c" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="costs" 
                  name="إجمالي التكاليف"
                  stroke="#03062f" 
                  strokeWidth={2}
                />
                <Bar 
                  dataKey="profit" 
                  name="الربح" 
                  fill="#4ade80"
                  stackId="a"
                />
                <Bar 
                  dataKey="fixedCost" 
                  name="التكاليف الثابتة" 
                  fill="#ffde59"
                />
                <Bar 
                  dataKey="variableCost" 
                  name="التكاليف المتغيرة" 
                  fill="#c084fc"
                />
                <Bar 
                  dataKey="loss" 
                  name="الخسارة" 
                  fill="#ef4444"
                  stackId="a"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </TabsContent>
        </div>

        <div className="mt-6 p-3 bg-muted/10 rounded-lg">
          <h4 className="font-medium mb-2">ملخص التحليل:</h4>
          <div className="text-sm space-y-2">
            <p>
              <span className="font-medium">نقطة التعادل:</span>{' '}
              {breakEvenPoint.toLocaleString()} وحدة - عندها تتساوى الإيرادات مع إجمالي التكاليف
            </p>
            {monthlySales > 0 && (
              <p>
                <span className="font-medium">الوضع الحالي:</span>{' '}
                {monthlySales > breakEvenPoint 
                  ? <span className="text-green-600">المبيعات الحالية ({monthlySales.toLocaleString()} وحدة) أعلى من نقطة التعادل، هذا يعني أن النشاط يحقق ربحاً بقيمة {((monthlySales - breakEvenPoint) * (unitPrice - unitVariableCost)).toLocaleString()} ريال</span>
                  : <span className="text-red-600">المبيعات الحالية ({monthlySales.toLocaleString()} وحدة) أقل من نقطة التعادل، يجب زيادة المبيعات بـ {(breakEvenPoint - monthlySales).toLocaleString()} وحدة للوصول إلى نقطة التعادل</span>
                }
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
