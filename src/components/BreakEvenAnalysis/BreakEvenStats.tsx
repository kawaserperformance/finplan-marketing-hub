
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowDown, ArrowUp, BarChart3 } from 'lucide-react';
import { BreakEvenData } from '@/types/breakEven';

export interface BreakEvenStatsProps {
  breakEvenPoint: number;
  breakEvenRevenue: number;
  breakEvenData: BreakEvenData;
  formatCurrency: (value: number | null | undefined) => string;
}

export const BreakEvenStats: React.FC<BreakEvenStatsProps> = ({
  breakEvenPoint,
  breakEvenRevenue,
  breakEvenData,
  formatCurrency
}) => {
  // Safely access properties with fallbacks
  const monthlySales = breakEvenData?.monthlySales ?? breakEvenData?.monthly_sales ?? 0;
  const unitPrice = breakEvenData?.unitPrice ?? breakEvenData?.unit_price ?? 0;
  const unitVariableCost = breakEvenData?.unitVariableCost ?? breakEvenData?.unit_variable_cost ?? 0;
  const fixedCosts = breakEvenData?.fixedCosts ?? breakEvenData?.fixed_costs ?? 0;

  const isProfitable = monthlySales > breakEvenPoint;
  
  // Calculate metrics
  const contributionMargin = unitPrice - unitVariableCost;
  
  const contributionMarginRatio = unitPrice > 0
    ? (contributionMargin / unitPrice) * 100
    : 0;
  
  const safetyMargin = monthlySales > 0 && breakEvenPoint > 0
    ? (1 - (breakEvenPoint / monthlySales)) * 100
    : 0;
  
  const currentProfit = (monthlySales * unitPrice) - 
    (fixedCosts + (monthlySales * unitVariableCost));
    
  // Safely handle percentage calculations  
  const getPercentageDisplay = (value: number): string => {
    if (isNaN(value) || !isFinite(value)) return '0%';
    return `${value.toFixed(1)}%`;
  };

  // Safe calculations for progress bar
  const calculatedWidth = (): string => {
    if (!isProfitable || breakEvenPoint <= 0) {
      if (breakEvenPoint > 0) {
        // Not profitable but have valid breakEvenPoint
        const ratio = Math.min(100, monthlySales / breakEvenPoint * 100);
        return `${ratio}%`;
      }
      return "0%";
    }
    // Is profitable with valid breakEvenPoint
    return "100%";
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          ملخص نقطة التعادل
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="p-4 bg-muted/30 rounded-lg border border-muted">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium">نقطة التعادل</h3>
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
              <p className="text-2xl font-bold text-primary">{isNaN(breakEvenPoint) ? 0 : Math.round(breakEvenPoint).toLocaleString()} وحدة</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground">الإيرادات عند نقطة التعادل:</p>
              <p className="text-xl font-bold text-primary">{formatCurrency(breakEvenRevenue || 0)}</p>
            </div>
            
            <div className="h-2 w-full bg-muted rounded-full mt-2">
              <div 
                className={`h-2 rounded-full ${isProfitable ? 'bg-green-600' : 'bg-red-600'}`}
                style={{ width: calculatedWidth() }}
              />
            </div>
            
            <p className="text-xs text-muted-foreground">
              {isProfitable
                ? `أنت تبيع ${Math.max(0, monthlySales - breakEvenPoint).toLocaleString()} وحدة فوق نقطة التعادل ${breakEvenPoint > 0 ? `(${Math.round(((monthlySales / breakEvenPoint) - 1) * 100)}% زيادة)` : ''}`
                : `تحتاج إلى بيع ${Math.max(0, breakEvenPoint - monthlySales).toLocaleString()} وحدة إضافية للوصول إلى نقطة التعادل`
              }
            </p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">هامش المساهمة للوحدة:</p>
            <p className="text-lg font-bold">{formatCurrency(contributionMargin || 0)}</p>
            <p className="text-xs text-muted-foreground">
              {`${getPercentageDisplay(contributionMarginRatio)} من سعر البيع`}
            </p>
          </div>
          
          <div>
            <p className="text-sm text-muted-foreground">هامش الأمان:</p>
            <p className="text-lg font-bold">
              {isProfitable ? getPercentageDisplay(safetyMargin) : '0%'}
            </p>
            <p className="text-xs text-muted-foreground">
              {isProfitable 
                ? 'نسبة الانخفاض الممكن في المبيعات قبل الوصول إلى نقطة التعادل'
                : 'لا يوجد هامش أمان حالياً'}
            </p>
          </div>
          
          <div>
            <p className="text-sm text-muted-foreground">الربح/الخسارة الشهرية:</p>
            <p className={`text-lg font-bold ${currentProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {currentProfit >= 0 
                ? formatCurrency(currentProfit)
                : `-${formatCurrency(Math.abs(currentProfit))}`
              }
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BreakEvenStats;
