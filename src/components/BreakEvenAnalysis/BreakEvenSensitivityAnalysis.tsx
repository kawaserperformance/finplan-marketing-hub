
import React, { useState, useMemo } from 'react';
import { useBreakEven } from '@/contexts/BreakEvenContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList } from 'recharts';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { LineChart, Line } from 'recharts';
import { CircleDollarSign, Activity } from 'lucide-react';

export const BreakEvenSensitivityAnalysis = () => {
  const { breakEvenData, breakEvenPoint } = useBreakEven();
  const [sensitivity, setSensitivity] = useState(10); // نسبة التغيير بالمئة
  const [viewType, setViewType] = useState<'bar' | 'line'>('bar');
  
  const sensitivityData = useMemo(() => {
    const { fixedCosts, unitPrice, unitVariableCost } = breakEvenData;
    
    // حساب نقطة التعادل الأصلية
    const originalBEP = breakEvenPoint;
    
    // حساب نقطة التعادل مع زيادة التكاليف الثابتة
    const fixedCostsIncBEP = Math.ceil(
      (fixedCosts * (1 + sensitivity/100)) / (unitPrice - unitVariableCost)
    );
    
    // حساب نقطة التعادل مع نقصان سعر البيع
    const unitPriceDecBEP = unitPrice <= unitVariableCost * (1 - sensitivity/100) ? 
      Infinity :
      Math.ceil(
        fixedCosts / (unitPrice * (1 - sensitivity/100) - unitVariableCost)
      );
    
    // حساب نقطة التعادل مع زيادة تكلفة الوحدة المتغيرة
    const unitCostIncBEP = unitPrice <= unitVariableCost * (1 + sensitivity/100) ?
      Infinity :
      Math.ceil(
        fixedCosts / (unitPrice - unitVariableCost * (1 + sensitivity/100))
      );
    
    const calcPercentChange = (newVal: number, origVal: number) => {
      if (origVal === 0) return 0;
      if (newVal === Infinity) return 0;
      return ((newVal - origVal) / origVal * 100).toFixed(1);
    };
    
    return [
      {
        name: 'الحالي',
        bep: originalBEP,
        percentChange: 0
      },
      {
        name: 'زيادة التكاليف الثابتة',
        bep: fixedCostsIncBEP,
        percentChange: calcPercentChange(fixedCostsIncBEP, originalBEP)
      },
      {
        name: 'انخفاض سعر البيع',
        bep: unitPriceDecBEP === Infinity ? originalBEP * 5 : unitPriceDecBEP,
        percentChange: unitPriceDecBEP === Infinity ? 500 : calcPercentChange(unitPriceDecBEP, originalBEP),
        isInfinity: unitPriceDecBEP === Infinity
      },
      {
        name: 'زيادة التكلفة المتغيرة',
        bep: unitCostIncBEP === Infinity ? originalBEP * 5 : unitCostIncBEP,
        percentChange: unitCostIncBEP === Infinity ? 500 : calcPercentChange(unitCostIncBEP, originalBEP),
        isInfinity: unitCostIncBEP === Infinity
      }
    ];
  }, [breakEvenData, breakEvenPoint, sensitivity]);
  
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background p-3 border rounded-md shadow-md">
          <p className="font-medium">{label}</p>
          {payload[0].payload.isInfinity ? (
            <p className="text-sm text-red-500">سيكون من المستحيل الوصول لنقطة التعادل</p>
          ) : (
            <>
              <p className="text-sm text-primary">نقطة التعادل: {payload[0].value.toLocaleString()} وحدة</p>
              <p className="text-sm text-muted-foreground">
                {Number(payload[1].value) > 0 ? 
                  `زيادة بنسبة ${payload[1].value}%` : 
                  Number(payload[1].value) < 0 ? 
                    `انخفاض بنسبة ${Math.abs(Number(payload[1].value))}%` : 
                    'لا تغيير'
                }
              </p>
            </>
          )}
        </div>
      );
    }
    return null;
  };

  // بيانات لرسم بياني متعدد المستويات للحساسية
  const rangeData = useMemo(() => {
    const { fixedCosts, unitPrice, unitVariableCost } = breakEvenData;
    const originalBEP = breakEvenPoint;
    const ranges = [5, 10, 15, 20, 25, 30];
    
    return ranges.map(range => {
      // حساب نقطة التعادل مع زيادة التكاليف الثابتة
      const fixedCostsIncBEP = Math.ceil(
        (fixedCosts * (1 + range/100)) / (unitPrice - unitVariableCost)
      );
      
      // حساب نقطة التعادل مع نقصان سعر البيع
      const unitPriceDecBEP = unitPrice <= unitVariableCost * (1 - range/100) ? 
        originalBEP * 3 :
        Math.ceil(
          fixedCosts / (unitPrice * (1 - range/100) - unitVariableCost)
        );
      
      // حساب نقطة التعادل مع زيادة تكلفة الوحدة المتغيرة
      const unitCostIncBEP = unitPrice <= unitVariableCost * (1 + range/100) ?
        originalBEP * 3 :
        Math.ceil(
          fixedCosts / (unitPrice - unitVariableCost * (1 + range/100))
        );
      
      return {
        range,
        fixedCostsIncBEP,
        unitPriceDecBEP,
        unitCostIncBEP
      };
    });
  }, [breakEvenData, breakEvenPoint]);

  const mostSensitive = useMemo(() => {
    if (sensitivityData.length < 4) return null;
    
    const changes = [
      { name: 'التكاليف الثابتة', change: Number(sensitivityData[1].percentChange) },
      { name: 'سعر البيع', change: Number(sensitivityData[2].percentChange) },
      { name: 'التكلفة المتغيرة', change: Number(sensitivityData[3].percentChange) }
    ];
    
    return changes.reduce((max, item) => max.change > item.change ? max : item);
  }, [sensitivityData]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            تحليل الحساسية لنقطة التعادل
          </CardTitle>
          <CardDescription>
            يوضح تأثير التغييرات في العوامل المختلفة على نقطة التعادل
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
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
                className="flex-1"
              />
              <span className="text-sm">30%</span>
            </div>
          </div>
          
          <Tabs value={viewType} onValueChange={(value) => setViewType(value as 'bar' | 'line')}>
            <TabsList className="grid grid-cols-2 w-full md:w-64 mx-auto">
              <TabsTrigger value="bar">رسم بياني شريطي</TabsTrigger>
              <TabsTrigger value="line">رسم بياني خطي</TabsTrigger>
            </TabsList>
            
            <TabsContent value="bar" className="mt-4">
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
            </TabsContent>
            
            <TabsContent value="line" className="mt-4">
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={rangeData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="range" 
                      label={{ value: 'نسبة التغيير %', position: 'insideBottom', offset: -5 }} 
                    />
                    <YAxis label={{ value: 'نقطة التعادل (وحدات)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="fixedCostsIncBEP" 
                      name="زيادة التكاليف الثابتة" 
                      stroke="#03062f" 
                      strokeWidth={2} 
                      dot={{ r: 5 }}
                      activeDot={{ r: 8 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="unitPriceDecBEP" 
                      name="انخفاض سعر البيع" 
                      stroke="#c60c0c" 
                      strokeWidth={2} 
                      dot={{ r: 5 }}
                      activeDot={{ r: 8 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="unitCostIncBEP" 
                      name="زيادة التكلفة المتغيرة" 
                      stroke="#ffde59" 
                      strokeWidth={2} 
                      dot={{ r: 5 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="mt-6 space-y-4">
            <h4 className="font-medium">تحليل النتائج:</h4>
            <div className="bg-muted/20 p-4 rounded-md">
              <ul className="list-disc list-inside space-y-3">
                <li>
                  <span className="font-medium">تأثير التكاليف الثابتة:</span>{' '}
                  زيادة التكاليف الثابتة بنسبة {sensitivity}% تؤدي إلى زيادة نقطة التعادل بنسبة {sensitivityData[1].percentChange}%.
                </li>
                <li>
                  <span className="font-medium">تأثير سعر البيع:</span>{' '}
                  {sensitivityData[2].isInfinity ? (
                    <span className="text-red-600">انخفاض سعر البيع بنسبة {sensitivity}% سيجعل سعر البيع أقل من التكلفة المتغيرة، مما يجعل الوصول لنقطة التعادل مستحيلاً.</span>
                  ) : (
                    <>انخفاض سعر البيع بنسبة {sensitivity}% يؤدي إلى زيادة نقطة التعادل بنسبة {sensitivityData[2].percentChange}%.</>
                  )}
                </li>
                <li>
                  <span className="font-medium">تأثير التكلفة المتغيرة:</span>{' '}
                  {sensitivityData[3].isInfinity ? (
                    <span className="text-red-600">زيادة التكلفة المتغيرة بنسبة {sensitivity}% ستجعل التكلفة المتغيرة أكبر من سعر البيع، مما يجعل الوصول لنقطة التعادل مستحيلاً.</span>
                  ) : (
                    <>زيادة التكلفة المتغيرة للوحدة بنسبة {sensitivity}% تؤدي إلى زيادة نقطة التعادل بنسبة {sensitivityData[3].percentChange}%.</>
                  )}
                </li>
                {mostSensitive && (
                  <li className="font-medium text-amber-600">
                    <span>التوصية:</span>{' '}
                    {mostSensitive.name === 'التكاليف الثابتة' ?
                      'يجب التركيز على تقليل التكاليف الثابتة حيث أنها الأكثر تأثيراً على نقطة التعادل.' :
                    mostSensitive.name === 'سعر البيع' ?
                      'يجب الحفاظ على مستوى مناسب لسعر البيع حيث أن تخفيضه يؤثر بشكل كبير على نقطة التعادل.' :
                      'يجب العمل على ضبط التكاليف المتغيرة حيث أن زيادتها تؤثر بشكل كبير على نقطة التعادل.'}
                  </li>
                )}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CircleDollarSign className="h-5 w-5 text-primary" />
            تحليل الأثر المالي
          </CardTitle>
          <CardDescription>
            يوضح الأثر المالي للتغييرات في العوامل المختلفة على الربحية
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-muted/10 p-4 rounded-md">
                <h4 className="font-medium mb-2 text-primary">تقليل التكاليف الثابتة بنسبة {sensitivity}%</h4>
                <p className="text-sm mb-2">
                  سيؤدي إلى انخفاض نقطة التعادل من {breakEvenPoint.toLocaleString()} وحدة إلى{' '}
                  {Math.ceil(breakEvenPoint * (1 - sensitivity/100)).toLocaleString()} وحدة
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded">
                  <p className="text-sm text-green-800 dark:text-green-300">
                    الزيادة في الأرباح: {(breakEvenData.fixedCosts * sensitivity/100).toLocaleString()} ريال
                  </p>
                </div>
              </div>
              
              <div className="bg-muted/10 p-4 rounded-md">
                <h4 className="font-medium mb-2 text-primary">زيادة سعر البيع بنسبة {sensitivity}%</h4>
                <p className="text-sm mb-2">
                  سيؤدي إلى زيادة سعر البيع من {breakEvenData.unitPrice} ريال إلى {(breakEvenData.unitPrice * (1 + sensitivity/100)).toFixed(1)} ريال
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded">
                  <p className="text-sm text-green-800 dark:text-green-300">
                    الزيادة في الأرباح: {(breakEvenData.monthlySales * breakEvenData.unitPrice * sensitivity/100).toLocaleString()} ريال
                  </p>
                </div>
              </div>
              
              <div className="bg-muted/10 p-4 rounded-md">
                <h4 className="font-medium mb-2 text-primary">تقليل التكلفة المتغيرة بنسبة {sensitivity}%</h4>
                <p className="text-sm mb-2">
                  سيؤدي إلى انخفاض تكلفة الوحدة المتغيرة من {breakEvenData.unitVariableCost} ريال إلى {(breakEvenData.unitVariableCost * (1 - sensitivity/100)).toFixed(1)} ريال
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded">
                  <p className="text-sm text-green-800 dark:text-green-300">
                    الزيادة في الأرباح: {(breakEvenData.monthlySales * breakEvenData.unitVariableCost * sensitivity/100).toLocaleString()} ريال
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-md mt-4">
              <h4 className="font-medium text-amber-800 dark:text-amber-400 mb-2">ملاحظات هامة حول التحليل:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-amber-700 dark:text-amber-300">
                <li>يعتمد التحليل على افتراض ثبات العوامل الأخرى عند تغيير عامل واحد</li>
                <li>قد تكون هناك علاقة بين سعر البيع وحجم الطلب (المرونة السعرية) لم تؤخذ في الاعتبار</li>
                <li>تحليل الحساسية يساعد في تحديد أولويات التحسين وليس تنبؤات دقيقة</li>
                <li>يجب دراسة تأثير التغييرات على العملاء والمنافسين قبل اتخاذ أي قرار</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
