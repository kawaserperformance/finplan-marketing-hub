
import React, { useState, useMemo } from 'react';
import { useBreakEven } from '@/contexts/BreakEvenContext';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList } from 'recharts';

export const BreakEvenSensitivityAnalysis = () => {
  const { breakEvenData, breakEvenPoint } = useBreakEven();
  const [sensitivity, setSensitivity] = useState(10); // نسبة التغيير بالمئة
  
  const sensitivityData = useMemo(() => {
    const { fixedCosts, unitPrice, unitVariableCost } = breakEvenData;
    
    // حساب نقطة التعادل الأصلية
    const originalBEP = breakEvenPoint;
    
    // حساب نقطة التعادل مع زيادة التكاليف الثابتة
    const fixedCostsIncBEP = Math.ceil(
      (fixedCosts * (1 + sensitivity/100)) / (unitPrice - unitVariableCost)
    );
    
    // حساب نقطة التعادل مع نقصان سعر البيع
    const unitPriceDecBEP = Math.ceil(
      fixedCosts / (unitPrice * (1 - sensitivity/100) - unitVariableCost)
    );
    
    // حساب نقطة التعادل مع زيادة تكلفة الوحدة المتغيرة
    const unitCostIncBEP = Math.ceil(
      fixedCosts / (unitPrice - unitVariableCost * (1 + sensitivity/100))
    );
    
    return [
      {
        name: 'الحالي',
        bep: originalBEP,
        percentChange: 0
      },
      {
        name: 'زيادة التكاليف الثابتة',
        bep: fixedCostsIncBEP,
        percentChange: ((fixedCostsIncBEP - originalBEP) / originalBEP * 100).toFixed(1)
      },
      {
        name: 'انخفاض سعر البيع',
        bep: unitPriceDecBEP,
        percentChange: ((unitPriceDecBEP - originalBEP) / originalBEP * 100).toFixed(1)
      },
      {
        name: 'زيادة التكلفة المتغيرة',
        bep: unitCostIncBEP,
        percentChange: ((unitCostIncBEP - originalBEP) / originalBEP * 100).toFixed(1)
      }
    ];
  }, [breakEvenData, breakEvenPoint, sensitivity]);
  
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background p-3 border rounded-md shadow-md">
          <p className="font-medium">{label}</p>
          <p className="text-sm text-primary">نقطة التعادل: {payload[0].value.toLocaleString()} وحدة</p>
          <p className="text-sm text-muted-foreground">
            {Number(payload[1].value) > 0 ? 
              `زيادة بنسبة ${payload[1].value}%` : 
              Number(payload[1].value) < 0 ? 
                `انخفاض بنسبة ${Math.abs(Number(payload[1].value))}%` : 
                'لا تغيير'
            }
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">تحليل الحساسية لنقطة التعادل</h3>
        <p className="text-muted-foreground mb-6">
          يوضح تأثير التغييرات في العوامل المختلفة على نقطة التعادل
        </p>
        
        <div className="mb-6">
          <Label htmlFor="sensitivity" className="mb-2 block">
            نسبة التغيير: {sensitivity}%
          </Label>
          <div className="flex items-center gap-4">
            <span className="text-sm">5%</span>
            <Slider
              id="sensitivity"
              value={[sensitivity]}
              min={5}
              max={30}
              step={5}
              onValueChange={(values) => setSensitivity(values[0])}
            />
            <span className="text-sm">30%</span>
          </div>
        </div>
        
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={sensitivityData}
              margin={{ top: 20, right: 30, left: 20, bottom: 70 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis label={{ value: 'نقطة التعادل (وحدات)', angle: -90, position: 'insideLeft' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend verticalAlign="top" />
              <Bar 
                dataKey="bep" 
                name="نقطة التعادل" 
                fill="#29e45c"
              >
                <LabelList dataKey="bep" position="top" formatter={(value: number) => value.toLocaleString()} />
              </Bar>
              <Bar 
                dataKey="percentChange" 
                name="نسبة التغيير" 
                fill="#03062f" 
                hide
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-6 space-y-3">
          <h4 className="font-medium">تحليل النتائج:</h4>
          <div className="bg-muted/20 p-4 rounded-md">
            <ul className="list-disc list-inside space-y-2">
              <li>
                <span className="font-medium">تأثير التكاليف الثابتة:</span>{' '}
                زيادة التكاليف الثابتة بنسبة {sensitivity}% تؤدي إلى زيادة نقطة التعادل بنسبة {sensitivityData[1].percentChange}%.
              </li>
              <li>
                <span className="font-medium">تأثير سعر البيع:</span>{' '}
                انخفاض سعر البيع بنسبة {sensitivity}% يؤدي إلى زيادة نقطة التعادل بنسبة {sensitivityData[2].percentChange}%.
              </li>
              <li>
                <span className="font-medium">تأثير التكلفة المتغيرة:</span>{' '}
                زيادة التكلفة المتغيرة للوحدة بنسبة {sensitivity}% تؤدي إلى زيادة نقطة التعادل بنسبة {sensitivityData[3].percentChange}%.
              </li>
              <li>
                <span className="font-medium">التوصية:</span>{' '}
                {
                  Math.max(Number(sensitivityData[1].percentChange), Number(sensitivityData[2].percentChange), Number(sensitivityData[3].percentChange)) === Number(sensitivityData[1].percentChange) ?
                    'يجب التركيز على تقليل التكاليف الثابتة حيث أنها الأكثر تأثيراً على نقطة التعادل.' :
                  Math.max(Number(sensitivityData[1].percentChange), Number(sensitivityData[2].percentChange), Number(sensitivityData[3].percentChange)) === Number(sensitivityData[2].percentChange) ?
                    'يجب الحفاظ على مستوى مناسب لسعر البيع حيث أن تخفيضه يؤثر بشكل كبير على نقطة التعادل.' :
                    'يجب العمل على ضبط التكاليف المتغيرة حيث أن زيادتها تؤثر بشكل كبير على نقطة التعادل.'
                }
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};
