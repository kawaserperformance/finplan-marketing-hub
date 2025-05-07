
import React, { useState } from 'react';
import { useBreakEven } from '@/contexts/BreakEvenContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Calculator, TrendingUp, DollarSign, Target } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export const BreakEvenCalculator = () => {
  const { breakEvenData, setBreakEvenData, breakEvenPoint, breakEvenRevenue, contributionMargin, unitsForTarget } = useBreakEven();
  const [targetProfit, setTargetProfit] = useState<number>(10000);

  const handleInputChange = (field: keyof typeof breakEvenData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    setBreakEvenData(prev => ({ ...prev, [field]: value }));
  };

  const handleTargetProfitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    setTargetProfit(value);
  };

  const unitsForTargetProfit = unitsForTarget(targetProfit);
  const revenueForTargetProfit = unitsForTargetProfit * breakEvenData.unitPrice;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-primary" />
              حاسبة نقطة التعادل
            </CardTitle>
            <CardDescription>أدخل المعلمات الأساسية لحساب نقطة التعادل</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="fixedCosts">التكاليف الثابتة الشهرية</Label>
              <Input
                id="fixedCosts"
                type="number"
                value={breakEvenData.fixedCosts}
                onChange={handleInputChange('fixedCosts')}
              />
            </div>
            
            <div>
              <Label htmlFor="unitPrice">سعر بيع الوحدة</Label>
              <Input
                id="unitPrice"
                type="number"
                value={breakEvenData.unitPrice}
                onChange={handleInputChange('unitPrice')}
              />
            </div>
            
            <div>
              <Label htmlFor="unitVariableCost">تكلفة الوحدة المتغيرة</Label>
              <Input
                id="unitVariableCost"
                type="number"
                value={breakEvenData.unitVariableCost}
                onChange={handleInputChange('unitVariableCost')}
              />
              {breakEvenData.unitVariableCost >= breakEvenData.unitPrice && (
                <p className="text-red-500 text-sm mt-1">يجب أن تكون تكلفة الوحدة أقل من سعر البيع</p>
              )}
            </div>
            
            <div>
              <Label htmlFor="monthlySales">المبيعات الشهرية (وحدات)</Label>
              <Input
                id="monthlySales"
                type="number"
                value={breakEvenData.monthlySales}
                onChange={handleInputChange('monthlySales')}
              />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              نتائج التحليل
            </CardTitle>
            <CardDescription>نتائج حساب نقطة التعادل والتحليل المالي</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert className="bg-green-50 dark:bg-green-900/20 border-green-200">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <AlertTitle className="text-green-800 dark:text-green-300">نقطة التعادل</AlertTitle>
              <AlertDescription>
                <div className="space-y-1">
                  <p className="text-green-700 dark:text-green-300">
                    عدد الوحدات: <span className="font-bold">{breakEvenPoint.toLocaleString()} وحدة</span>
                  </p>
                  <p className="text-green-700 dark:text-green-300">
                    الإيرادات عند نقطة التعادل: <span className="font-bold">{breakEvenRevenue.toLocaleString()} ريال</span>
                  </p>
                </div>
              </AlertDescription>
            </Alert>
            
            <Separator />
            
            <div>
              <Label htmlFor="targetProfit">الربح المستهدف</Label>
              <div className="flex items-center gap-2 mt-1">
                <Input
                  id="targetProfit"
                  type="number"
                  value={targetProfit}
                  onChange={handleTargetProfitChange}
                />
                <span className="text-sm whitespace-nowrap">ريال</span>
              </div>
            </div>
            
            <Alert className="bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200">
              <Target className="h-4 w-4 text-indigo-600" />
              <AlertTitle className="text-indigo-800 dark:text-indigo-300">لتحقيق الربح المستهدف</AlertTitle>
              <AlertDescription>
                <div className="space-y-1">
                  <p className="text-indigo-700 dark:text-indigo-300">
                    عدد الوحدات اللازمة: <span className="font-bold">{unitsForTargetProfit.toLocaleString()} وحدة</span>
                  </p>
                  <p className="text-indigo-700 dark:text-indigo-300">
                    الإيرادات اللازمة: <span className="font-bold">{revenueForTargetProfit.toLocaleString()} ريال</span>
                  </p>
                </div>
              </AlertDescription>
            </Alert>
            
            <div className="mt-4">
              <h4 className="font-medium mb-2">معادلة نقطة التعادل:</h4>
              <div className="p-3 bg-muted/20 rounded-md text-sm">
                <p className="font-bold text-center mb-2">نقطة التعادل (وحدات) = التكاليف الثابتة ÷ هامش المساهمة</p>
                <p className="text-center">
                  {breakEvenPoint.toLocaleString()} = {breakEvenData.fixedCosts.toLocaleString()} ÷ {contributionMargin.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-primary" />
            تحليل الربحية
          </CardTitle>
          <CardDescription>تحليل الوضع الحالي للمبيعات والربحية</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-3 bg-muted/10 rounded-md">
                <p className="text-sm text-muted-foreground mb-1">إجمالي الإيرادات الشهرية:</p>
                <p className="text-xl font-bold">
                  {(breakEvenData.monthlySales * breakEvenData.unitPrice).toLocaleString()} ريال
                </p>
              </div>
              
              <div className="p-3 bg-muted/10 rounded-md">
                <p className="text-sm text-muted-foreground mb-1">إجمالي التكاليف الشهرية:</p>
                <p className="text-xl font-bold">
                  {(breakEvenData.fixedCosts + breakEvenData.monthlySales * breakEvenData.unitVariableCost).toLocaleString()} ريال
                </p>
              </div>
              
              <div className="p-3 bg-muted/10 rounded-md md:col-span-2 lg:col-span-1">
                <p className="text-sm text-muted-foreground mb-1">صافي الربح/الخسارة الشهرية:</p>
                <p className={`text-xl font-bold ${breakEvenData.monthlySales > breakEvenPoint ? 'text-green-600' : 'text-red-600'}`}>
                  {((breakEvenData.monthlySales * breakEvenData.unitPrice) - (breakEvenData.fixedCosts + breakEvenData.monthlySales * breakEvenData.unitVariableCost)).toLocaleString()} ريال
                  {breakEvenData.monthlySales > breakEvenPoint ? ' (ربح)' : ' (خسارة)'}
                </p>
              </div>
            </div>
            
            <div className="bg-muted/20 p-4 rounded-md">
              <h4 className="font-medium mb-2">الوضع الحالي مقارنة بنقطة التعادل:</h4>
              {breakEvenData.monthlySales > breakEvenPoint ? (
                <div className="space-y-2">
                  <p className="text-green-600">
                    المبيعات الحالية ({breakEvenData.monthlySales.toLocaleString()} وحدة) أعلى من نقطة التعادل بنسبة {((breakEvenData.monthlySales / breakEvenPoint - 1) * 100).toFixed(1)}%. هذا يعني أن نشاطك التجاري يحقق أرباحاً.
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">هامش الأمان:</span> يمكن أن تنخفض المبيعات بنسبة {((breakEvenData.monthlySales - breakEvenPoint) / breakEvenData.monthlySales * 100).toFixed(1)}% قبل الوصول إلى نقطة التعادل.
                  </p>
                </div>
              ) : breakEvenData.monthlySales < breakEvenPoint ? (
                <div className="space-y-2">
                  <p className="text-red-600">
                    المبيعات الحالية ({breakEvenData.monthlySales.toLocaleString()} وحدة) أقل من نقطة التعادل بنسبة {((1 - breakEvenData.monthlySales / breakEvenPoint) * 100).toFixed(1)}%. يجب زيادة المبيعات للوصول إلى نقطة التعادل.
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">التحسين المطلوب:</span> زيادة المبيعات بـ {(breakEvenPoint - breakEvenData.monthlySales).toLocaleString()} وحدة، أو خفض التكاليف الثابتة، أو زيادة سعر البيع، أو خفض التكاليف المتغيرة.
                  </p>
                </div>
              ) : (
                <p className="text-amber-600">
                  المبيعات الحالية تساوي بالضبط نقطة التعادل. هذا يعني أن نشاطك التجاري لا يحقق ربحاً ولا خسارة.
                </p>
              )}
            </div>
            
            <div className="mt-4">
              <h4 className="font-medium mb-2">توصيات لتحسين نقطة التعادل:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 bg-green-50 dark:bg-green-900/10 rounded-md">
                  <h5 className="font-medium text-green-800 dark:text-green-400 mb-1">لتخفيض نقطة التعادل</h5>
                  <ul className="list-disc list-inside space-y-1 text-sm text-green-700 dark:text-green-300">
                    <li>خفض التكاليف الثابتة</li>
                    <li>زيادة سعر البيع إذا كان السوق يسمح</li>
                    <li>تقليل تكلفة الوحدة المتغيرة</li>
                    <li>تحسين كفاءة الإنتاج</li>
                  </ul>
                </div>
                
                <div className="p-3 bg-indigo-50 dark:bg-indigo-900/10 rounded-md">
                  <h5 className="font-medium text-indigo-800 dark:text-indigo-400 mb-1">لزيادة الربحية</h5>
                  <ul className="list-disc list-inside space-y-1 text-sm text-indigo-700 dark:text-indigo-300">
                    <li>زيادة حجم المبيعات من خلال تحسين التسويق</li>
                    <li>تنويع المنتجات لزيادة متوسط سعر البيع</li>
                    <li>استهداف قطاعات سوقية ذات هوامش ربح أعلى</li>
                    <li>تطبيق استراتيجية تسعير فعّالة</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
