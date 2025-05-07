
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from "recharts";
import { Info } from "lucide-react";

interface BreakEvenChartProps {
  breakEvenPoint: number;
  monthlyUnits: number;
  sellingPrice: number;
  unitDirectCost: number;
  fixedCost: number;
}

const generateBreakEvenData = (
  breakEvenPoint: number,
  monthlyUnits: number,
  sellingPrice: number,
  unitDirectCost: number,
  fixedCost: number
) => {
  // Calculate maximum units to show on chart
  const maxUnits = Math.max(monthlyUnits, Math.ceil(breakEvenPoint * 1.5));
  
  // Generate data points for the chart
  const step = Math.ceil(maxUnits / 10); // Create ~10 data points
  const data = [];
  
  for (let units = 0; units <= maxUnits; units += step) {
    const revenue = units * sellingPrice;
    const totalCost = fixedCost + (units * unitDirectCost);
    const profit = revenue - totalCost;
    
    data.push({
      units,
      إيرادات: revenue,
      تكاليف: totalCost,
      أرباح: profit > 0 ? profit : 0
    });
  }
  
  return data;
};

export const BreakEvenChart = ({
  breakEvenPoint,
  monthlyUnits,
  sellingPrice,
  unitDirectCost,
  fixedCost
}: BreakEvenChartProps) => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    setData(generateBreakEvenData(
      breakEvenPoint,
      monthlyUnits,
      sellingPrice,
      unitDirectCost,
      fixedCost
    ));
  }, [breakEvenPoint, monthlyUnits, sellingPrice, unitDirectCost, fixedCost]);

  if (breakEvenPoint <= 0) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>تحليل نقطة التعادل</CardTitle>
          <CardDescription>لا توجد بيانات كافية لعرض تحليل نقطة التعادل</CardDescription>
        </CardHeader>
        <CardContent className="h-60 flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <Info className="h-10 w-10 mx-auto mb-4 opacity-50" />
            <p>قم بإدخال بيانات المعلمات الأساسية لعرض تحليل نقطة التعادل</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>تحليل نقطة التعادل</CardTitle>
        <CardDescription>تحليل العلاقة بين الإيرادات والتكاليف بناءً على عدد الوحدات</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-60">
          <ChartContainer 
            id="breakeven-chart"
            className="h-full w-full"
            config={{
              "إيرادات": { color: '#29e45c' },
              "تكاليف": { color: '#03062f' },
              "أرباح": { color: '#ffde59' }
            }}
          >
            <ResponsiveContainer>
              <BarChart
                data={data}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="units" label={{ value: 'الوحدات', position: 'insideBottomRight', offset: -5 }} />
                <YAxis yAxisId="left" />
                <Tooltip formatter={(value) => `${value} ريال`} />
                <Legend />
                <Bar yAxisId="left" dataKey="إيرادات" fill="#29e45c" name="الإيرادات" />
                <Bar yAxisId="left" dataKey="تكاليف" fill="#03062f" name="التكاليف" />
                <ReferenceLine
                  yAxisId="left"
                  x={Math.ceil(breakEvenPoint)}
                  stroke="#c60c0c"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  label={{
                    value: `نقطة التعادل: ${Math.ceil(breakEvenPoint)} وحدة`,
                    position: 'top',
                    fill: '#c60c0c'
                  }}
                />
                {monthlyUnits > 0 && (
                  <ReferenceLine
                    yAxisId="left"
                    x={monthlyUnits}
                    stroke="#ffde59"
                    strokeWidth={2}
                    label={{
                      value: `الوحدات الشهرية: ${monthlyUnits}`,
                      position: 'bottom',
                      fill: '#ffde59'
                    }}
                  />
                )}
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        <div className="mt-4 text-sm text-muted-foreground">
          <p>
            <strong>نقطة التعادل:</strong> {Math.ceil(breakEvenPoint)} وحدة - النقطة التي تتساوى عندها الإيرادات مع التكاليف
          </p>
          {monthlyUnits > 0 && (
            <p className="mt-1">
              <strong>الوضع الحالي:</strong> {' '}
              {monthlyUnits > breakEvenPoint 
                ? <span className="text-green-600">أعلى من نقطة التعادل بنسبة {Math.round(((monthlyUnits - breakEvenPoint) / breakEvenPoint) * 100)}%</span>
                : <span className="text-red-600">أقل من نقطة التعادل بنسبة {Math.round(((breakEvenPoint - monthlyUnits) / breakEvenPoint) * 100)}%</span>
              }
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default BreakEvenChart;
