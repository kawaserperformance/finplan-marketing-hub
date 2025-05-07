
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { BreakEvenData } from '@/types/breakEven';

export interface BreakEvenSensitivityAnalysisProps {
  breakEvenPoint: number;
  breakEvenRevenue: number;
  breakEvenData: BreakEvenData;
  formatCurrency: (value: number) => string;
}

export const BreakEvenSensitivityAnalysis: React.FC<BreakEvenSensitivityAnalysisProps> = ({
  breakEvenPoint,
  breakEvenRevenue,
  breakEvenData,
  formatCurrency
}) => {
  const [sensitivityPercentage, setSensitivityPercentage] = useState(10);
  
  // حساب نقط التعادل للسيناريوهات المختلفة
  const calculate = () => {
    const contributionMargin = breakEvenData.unitPrice - breakEvenData.unitVariableCost;
    
    // نقطة التعادل الأصلية
    const originalBEP = breakEvenPoint;
    
    // سيناريو 1: زيادة التكاليف الثابتة بنسبة معينة
    const fixedCostsIncreased = breakEvenData.fixedCosts * (1 + sensitivityPercentage / 100);
    const bep1 = contributionMargin > 0 ? fixedCostsIncreased / contributionMargin : 0;
    
    // سيناريو 2: انخفاض سعر البيع بنسبة معينة
    const unitPriceDecreased = breakEvenData.unitPrice * (1 - sensitivityPercentage / 100);
    const newContributionMargin1 = unitPriceDecreased - breakEvenData.unitVariableCost;
    const bep2 = newContributionMargin1 > 0 ? breakEvenData.fixedCosts / newContributionMargin1 : 0;
    
    // سيناريو 3: زيادة التكلفة المتغيرة بنسبة معينة
    const unitVarCostIncreased = breakEvenData.unitVariableCost * (1 + sensitivityPercentage / 100);
    const newContributionMargin2 = breakEvenData.unitPrice - unitVarCostIncreased;
    const bep3 = newContributionMargin2 > 0 ? breakEvenData.fixedCosts / newContributionMargin2 : 0;
    
    return [
      { name: 'الحالي', bep: Math.ceil(originalBEP) },
      { name: 'زيادة التكاليف الثابتة', bep: Math.ceil(bep1) },
      { name: 'انخفاض سعر البيع', bep: Math.ceil(bep2) },
      { name: 'زيادة التكلفة المتغيرة', bep: Math.ceil(bep3) },
    ];
  };
  
  const chartData = calculate();
  const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042'];

  return (
    <Card>
      <CardHeader>
        <CardTitle>تحليل حساسية نقطة التعادل</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <Label>نسبة التغيير: {sensitivityPercentage}%</Label>
          <Slider
            value={[sensitivityPercentage]}
            min={5}
            max={30}
            step={1}
            onValueChange={(value) => setSensitivityPercentage(value[0])}
            className="my-4"
          />
          <p className="text-sm text-muted-foreground">
            اسحب لتعديل نسبة التغيير لعرض تأثير التغييرات في المتغيرات الرئيسية على نقطة التعادل.
          </p>
        </div>
        
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis label={{ value: 'عدد الوحدات', angle: -90, position: 'insideLeft' }} />
              <Tooltip formatter={(value) => `${value} وحدة`} />
              <Legend />
              <Bar dataKey="bep" name="نقطة التعادل (وحدات)">
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {chartData.map((item, index) => (
            <div key={index} className="p-4 bg-muted/20 rounded-lg">
              <h3 className="font-medium mb-2">{item.name}</h3>
              <p><strong>نقطة التعادل:</strong> {item.bep.toLocaleString()} وحدة</p>
              <p><strong>الإيرادات عند نقطة التعادل:</strong> {formatCurrency(item.bep * breakEvenData.unitPrice)}</p>
              {index > 0 && (
                <p className="mt-1 text-sm">
                  <strong>التغيير عن الحالة الأساسية:</strong>{" "}
                  <span className={item.bep > chartData[0].bep ? "text-red-500" : "text-green-500"}>
                    {item.bep > chartData[0].bep ? "+" : "-"}
                    {Math.abs(((item.bep / chartData[0].bep) - 1) * 100).toFixed(1)}%
                  </span>
                </p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
