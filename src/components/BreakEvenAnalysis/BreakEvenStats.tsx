
import React from 'react';
import { useBreakEven } from '@/contexts/BreakEvenContext';
import { Card } from '@/components/ui/card';

export const BreakEvenStats = () => {
  const { breakEvenPoint, breakEvenRevenue, contributionMargin, contributionMarginRatio } = useBreakEven();

  return (
    <>
      <Card className="p-4 col-span-1 md:col-span-1 bg-muted/10 hover:bg-muted/20 transition-colors">
        <h3 className="text-lg font-medium mb-2">نقطة التعادل</h3>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-muted-foreground">عدد الوحدات:</p>
            <p className="text-2xl font-bold text-primary">{breakEvenPoint.toLocaleString()} وحدة</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">الإيرادات عند نقطة التعادل:</p>
            <p className="text-2xl font-bold text-primary">{breakEvenRevenue.toLocaleString()} ريال</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 col-span-1 md:col-span-2 bg-muted/10 hover:bg-muted/20 transition-colors">
        <h3 className="text-lg font-medium mb-4">معلومات إضافية</h3>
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
            <p className="text-sm text-muted-foreground">معامل الأمان:</p>
            <p className="text-xl font-bold text-primary">
              {breakEvenPoint > 0 ? ((1 - breakEvenPoint / (breakEvenPoint * 1.2)) * 100).toFixed(1) : 0}%
            </p>
          </div>
        </div>
      </Card>
    </>
  );
};
