
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Slider } from '@/components/ui/slider';
import { BreakEvenData } from '@/types/breakEven';
import { generateSensitivityAnalysisData } from '@/utils/breakEvenUtils';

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
  const [percentageChange, setPercentageChange] = useState<number>(10);
  
  // Generate sensitivity analysis data
  const sensitivityData = generateSensitivityAnalysisData(breakEvenData, percentageChange);

  return (
    <Card>
      <CardHeader>
        <CardTitle>تحليل الحساسية</CardTitle>
        <CardDescription>
          تأثير التغييرات في المتغيرات الرئيسية على نقطة التعادل
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium mb-2 block">
              نسبة التغيير: {percentageChange}%
            </label>
            <Slider
              value={[percentageChange]}
              onValueChange={(value) => setPercentageChange(value[0])}
              min={5}
              max={50}
              step={1}
              className="mb-6"
            />
          </div>
          
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sensitivityData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" label={{ value: 'عدد الوحدات', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  formatter={(value) => [
                    `${value.toLocaleString()} وحدة`, 
                    'نقطة التعادل'
                  ]}
                  labelFormatter={(name) => `${name}`}
                />
                <Bar yAxisId="left" dataKey="bep" fill="#8884d8" name="نقطة التعادل">
                  {sensitivityData.map((entry, index) => {
                    // Convert percentChange to number explicitly before comparison
                    const percentChangeValue = typeof entry.percentChange === 'string' 
                      ? parseFloat(entry.percentChange) 
                      : entry.percentChange || 0;
                    
                    return (
                      <text
                        key={`label-${index}`}
                        x={0}
                        y={0}
                        dx={30}
                        dy={-10}
                        fill="#000"
                        textAnchor="middle"
                      >
                        {percentChangeValue > 0 ? `+${percentChangeValue}%` : `${percentChangeValue}%`}
                      </text>
                    );
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 border rounded-md bg-muted/10">
              <h4 className="font-semibold mb-2">تأثير التكاليف الثابتة</h4>
              <p className="text-sm">
                زيادة التكاليف الثابتة بنسبة {percentageChange}% يؤدي إلى زيادة نقطة التعادل من{' '}
                <strong>{breakEvenPoint.toLocaleString()}</strong> إلى{' '}
                <strong>{sensitivityData[1]?.bep.toLocaleString() || '0'}</strong> وحدة
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/10">
              <h4 className="font-semibold mb-2">تأثير سعر البيع</h4>
              <p className="text-sm">
                انخفاض سعر البيع بنسبة {percentageChange}% يؤدي إلى زيادة نقطة التعادل من{' '}
                <strong>{breakEvenPoint.toLocaleString()}</strong> إلى{' '}
                <strong>{sensitivityData[2]?.bep.toLocaleString() || '0'}</strong> وحدة
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
