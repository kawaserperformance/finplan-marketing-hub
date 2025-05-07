
import React from 'react';
import { useBreakEven } from '@/contexts/BreakEvenContext';
import { Card } from '@/components/ui/card';
import { ArrowDown, ArrowUp, BarChart3, DollarSign, LineChart } from 'lucide-react';

export const BreakEvenStats = () => {
  const { 
    breakEvenPoint, 
    breakEvenRevenue, 
    contributionMargin, 
    contributionMarginRatio,
    safetyMargin,
    currentProfit,
    breakEvenData
  } = useBreakEven();

  const isProfitable = breakEvenData.monthlySales > breakEvenPoint;

  return (
    <>
      <Card className="p-4 col-span-1 md:col-span-1 bg-muted/10 hover:bg-muted/20 transition-colors">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            نقطة التعادل
          </h3>
          {isProfitable ? (
            <span className="text-green-600 text-sm flex items-center">
              <ArrowUp className="h-4 w-4 me-1" />
              متجاوزة
            </span>
          ) : (
            <span className="text-red-600 text-sm flex items-center">
              <ArrowDown className="h-4 w-4 me-1" />
              غير متحققة
            </span>
          )}
        </div>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-muted-foreground">عدد الوحدات:</p>
            <p className="text-2xl font-bold text-primary">{breakEvenPoint.toLocaleString()} وحدة</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">الإيرادات عند نقطة التعادل:</p>
            <p className="text-2xl font-bold text-primary">{breakEvenRevenue.toLocaleString()} ريال</p>
          </div>
          {safetyMargin > 0 && (
            <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-md text-sm">
              <p>
                لديك هامش أمان بنسبة{' '}
                <span className="font-bold text-green-600 dark:text-green-400">{safetyMargin.toFixed(1)}%</span>
              </p>
            </div>
          )}
        </div>
      </Card>

      <Card className="p-4 col-span-1 md:col-span-2 bg-muted/10 hover:bg-muted/20 transition-colors">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <LineChart className="h-5 w-5 text-primary" />
            معلومات إضافية
          </h3>
          {currentProfit > 0 ? (
            <span className="text-green-600 flex items-center text-sm">
              <DollarSign className="h-4 w-4" />
              {currentProfit.toLocaleString()} ريال ربح
            </span>
          ) : currentProfit < 0 ? (
            <span className="text-red-600 flex items-center text-sm">
              <DollarSign className="h-4 w-4" />
              {Math.abs(currentProfit).toLocaleString()} ريال خسارة
            </span>
          ) : (
            <span className="text-amber-600 flex items-center text-sm">
              لا ربح ولا خسارة
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">هامش المساهمة للوحدة:</p>
            <p className="text-xl font-bold text-primary">{contributionMargin.toLocaleString()} ريال</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">نسبة هامش المساهمة:</p>
            <p className="text-xl font-bold text-primary">{contributionMarginRatio.toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">نسبة التكاليف المتغيرة للوحدة:</p>
            <p className="text-xl font-bold text-primary">
              {((contributionMarginRatio > 0) ? 100 - contributionMarginRatio : 0).toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">المبيعات الشهرية الحالية:</p>
            <p className="text-xl font-bold text-primary">{breakEvenData.monthlySales.toLocaleString()} وحدة</p>
            <p className="text-xs text-muted-foreground mt-1">
              {breakEvenData.monthlySales > breakEvenPoint
                ? `أعلى من نقطة التعادل بـ ${(breakEvenData.monthlySales - breakEvenPoint).toLocaleString()} وحدة`
                : `أقل من نقطة التعادل بـ ${(breakEvenPoint - breakEvenData.monthlySales).toLocaleString()} وحدة`}
            </p>
          </div>
        </div>
      </Card>
    </>
  );
};
