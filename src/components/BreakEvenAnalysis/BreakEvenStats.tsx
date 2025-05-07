
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BreakEvenData } from '@/types/breakEven';
import { 
  calculateContributionMargin, 
  calculateContributionMarginRatio,
  calculateSafetyMargin,
  calculateCurrentProfit
} from '@/types/breakEven';
import { Banknote, Percent, TrendingUp } from 'lucide-react';

interface BreakEvenStatsProps {
  breakEvenPoint: number;
  breakEvenRevenue: number;
  breakEvenData: BreakEvenData;
  formatCurrency: (value: number) => string;
}

export const BreakEvenStats: React.FC<BreakEvenStatsProps> = ({
  breakEvenPoint,
  breakEvenRevenue,
  breakEvenData,
  formatCurrency
}) => {
  // Extract values with fallbacks
  const unitPrice = breakEvenData?.unitPrice || breakEvenData?.unit_price || 0;
  const unitVariableCost = breakEvenData?.unitVariableCost || breakEvenData?.unit_variable_cost || 0;
  const monthlySales = breakEvenData?.monthlySales || breakEvenData?.monthly_sales || 0;
  
  // Calculate derived metrics
  const contributionMargin = calculateContributionMargin(breakEvenData);
  const contributionMarginRatio = calculateContributionMarginRatio(breakEvenData);
  const safetyMargin = calculateSafetyMargin(breakEvenData);
  const currentProfit = calculateCurrentProfit(breakEvenData);
  
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex gap-2 items-center">
            <TrendingUp className="h-4 w-4" />
            نقطة التعادل
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="text-3xl font-bold">{breakEvenPoint.toLocaleString()} وحدة</div>
          <div className="text-sm text-muted-foreground">
            الإيرادات عند نقطة التعادل: {formatCurrency(breakEvenRevenue)}
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex gap-2 items-center">
            <Banknote className="h-4 w-4" />
            هامش المساهمة
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="text-2xl font-bold">{formatCurrency(contributionMargin)} <span className="text-sm">/ وحدة</span></div>
          <div className="text-sm text-muted-foreground">
            سعر البيع: {formatCurrency(unitPrice)} | التكلفة المتغيرة: {formatCurrency(unitVariableCost)}
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex gap-2 items-center">
            <Percent className="h-4 w-4" />
            نسب التحليل
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>نسبة هامش المساهمة:</span>
              <span className="font-bold">{contributionMarginRatio.toFixed(1)}%</span>
            </div>
            {monthlySales > 0 && (
              <div className="flex justify-between">
                <span>هامش الأمان:</span>
                <span className={`font-bold ${safetyMargin > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {safetyMargin.toFixed(1)}%
                </span>
              </div>
            )}
            {monthlySales > 0 && (
              <div className="flex justify-between">
                <span>الربح الشهري الحالي:</span>
                <span className={`font-bold ${currentProfit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(currentProfit)}
                </span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
