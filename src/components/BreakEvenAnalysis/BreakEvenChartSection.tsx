
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BreakEvenData } from '@/types/breakEven';
import { generateBreakEvenChartData } from '@/utils/breakEvenUtils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

export interface BreakEvenChartSectionProps {
  breakEvenPoint: number;
  breakEvenRevenue: number;
  breakEvenData: BreakEvenData;
  formatCurrency: (value: number) => string;
}

export const BreakEvenChartSection: React.FC<BreakEvenChartSectionProps> = ({
  breakEvenPoint,
  breakEvenRevenue,
  breakEvenData,
  formatCurrency
}) => {
  const chartData = generateBreakEvenChartData(
    breakEvenPoint,
    breakEvenData.fixedCosts || breakEvenData.fixed_costs,
    breakEvenData.unitPrice || breakEvenData.unit_price,
    breakEvenData.unitVariableCost || breakEvenData.unit_variable_cost,
    breakEvenData.monthlySales || breakEvenData.monthly_sales
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>الرسم البياني لنقطة التعادل</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="units" label={{ value: 'عدد الوحدات', position: 'insideBottom', offset: -5 }} />
              <YAxis yAxisId="left" label={{ value: 'المبلغ', position: 'insideLeft', angle: -90, offset: -5 }} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="revenue" name="الإيرادات" stroke="#8884d8" activeDot={{ r: 8 }} />
              <Line yAxisId="left" type="monotone" dataKey="costs" name="التكاليف" stroke="#82ca9d" />
              <Line yAxisId="left" type="monotone" dataKey="profit" name="الربح" stroke="#ffc658" />
              <ReferenceLine yAxisId="left" x={breakEvenPoint} stroke="red" label={`نقطة التعادل: ${breakEvenPoint.toLocaleString()} وحدة`} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 space-y-2">
          <p><strong>نقطة التعادل:</strong> {breakEvenPoint.toLocaleString()} وحدة</p>
          <p><strong>إيرادات نقطة التعادل:</strong> {formatCurrency(breakEvenRevenue)}</p>
          <p><strong>هامش المساهمة للوحدة:</strong> {formatCurrency((breakEvenData.unitPrice || breakEvenData.unit_price || 0) - (breakEvenData.unitVariableCost || breakEvenData.unit_variable_cost || 0))}</p>
        </div>
      </CardContent>
    </Card>
  );
};
