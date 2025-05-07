
import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export const BreakEvenCalculator: React.FC = () => {
  const [fixedCosts, setFixedCosts] = useState<number>(10000);
  const [unitPrice, setUnitPrice] = useState<number>(100);
  const [unitVariableCost, setUnitVariableCost] = useState<number>(40);
  const [breakevenPoint, setBreakevenPoint] = useState<number>(0);
  const [chartData, setChartData] = useState<any[]>([]);

  const calculateBreakeven = () => {
    if (unitPrice <= unitVariableCost) {
      // Price must be greater than variable cost
      return;
    }

    const contributionMargin = unitPrice - unitVariableCost;
    const breakeven = fixedCosts / contributionMargin;
    setBreakevenPoint(Math.ceil(breakeven));

    // Generate chart data
    generateChartData(breakeven);
  };

  const generateChartData = (breakeven: number) => {
    const maxUnits = Math.ceil(breakeven * 2); // Show up to 2x breakeven
    const step = Math.max(1, Math.floor(maxUnits / 10)); // At least 10 data points
    
    const data = [];
    
    for (let units = 0; units <= maxUnits; units += step) {
      const revenue = units * unitPrice;
      const totalCost = fixedCosts + (units * unitVariableCost);
      const profit = revenue - totalCost;
      
      data.push({
        units,
        إيرادات: revenue,
        تكاليف: totalCost,
        أرباح: profit > 0 ? profit : 0
      });
    }
    
    setChartData(data);
  };

  useEffect(() => {
    calculateBreakeven();
  }, [fixedCosts, unitPrice, unitVariableCost]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>حاسبة نقطة التعادل</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="fixed-costs">التكاليف الثابتة</Label>
              <Input
                id="fixed-costs"
                type="number"
                value={fixedCosts}
                onChange={(e) => setFixedCosts(Number(e.target.value))}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="unit-price">سعر الوحدة</Label>
              <Input
                id="unit-price"
                type="number"
                value={unitPrice}
                onChange={(e) => setUnitPrice(Number(e.target.value))}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="variable-cost">التكلفة المتغيرة للوحدة</Label>
              <Input
                id="variable-cost"
                type="number"
                value={unitVariableCost}
                onChange={(e) => setUnitVariableCost(Number(e.target.value))}
                className="mt-1"
              />
            </div>
          </div>

          <div className="p-3 bg-muted/50 rounded-md">
            <p className="text-center font-semibold">
              نقطة التعادل: {breakevenPoint} وحدة
            </p>
            <p className="text-center text-sm text-muted-foreground">
              إجمالي الإيرادات عند نقطة التعادل: {(breakevenPoint * unitPrice).toLocaleString()} ريال
            </p>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="units" label={{ value: 'عدد الوحدات', position: 'insideBottomRight', offset: -5 }} />
                <YAxis yAxisId="left" label={{ value: 'ريال', angle: -90, position: 'insideLeft' }} />
                <Tooltip formatter={(value) => [`${value.toLocaleString()} ريال`, '']} />
                <Area yAxisId="left" type="monotone" dataKey="إيرادات" stroke="#29e45c" fill="#29e45c" fillOpacity={0.3} />
                <Area yAxisId="left" type="monotone" dataKey="تكاليف" stroke="#03062f" fill="#03062f" fillOpacity={0.3} />
                <Area yAxisId="left" type="monotone" dataKey="أرباح" stroke="#ffde59" fill="#ffde59" fillOpacity={0.3} />
                <ReferenceLine 
                  yAxisId="left"
                  x={breakevenPoint} 
                  stroke="#c60c0c" 
                  strokeDasharray="5 5"
                  label={{ value: 'نقطة التعادل', position: 'top' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <Button onClick={calculateBreakeven} className="w-full">
            إعادة حساب نقطة التعادل
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default BreakEvenCalculator;
