
import React from 'react';
import { Card } from '@/components/ui/card';

interface DerivedMetrics {
  monthlySales: number;
  monthlyDirectCosts: number;
  profitMarginPercentage: string;
}

interface DerivedParametersProps {
  derivedMetrics: DerivedMetrics;
}

export const DerivedParameters = ({ derivedMetrics }: DerivedParametersProps) => {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-sm">المعلمات الإضافية المشتقة:</h3>
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-3 hover:bg-muted/20 transition-colors shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">إجمالي المبيعات الشهرية:</p>
          <p className="text-base font-bold text-primary mt-1">
            {derivedMetrics.monthlySales.toFixed(2)} ريال
          </p>
        </Card>
        <Card className="p-3 hover:bg-muted/20 transition-colors shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">إجمالي التكاليف المباشرة:</p>
          <p className="text-base font-bold text-primary mt-1">
            {derivedMetrics.monthlyDirectCosts.toFixed(2)} ريال
          </p>
        </Card>
        <Card className="p-3 hover:bg-muted/20 transition-colors shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">نسبة هامش الربح الإجمالية:</p>
          <p className="text-base font-bold text-primary mt-1">
            {derivedMetrics.profitMarginPercentage}%
          </p>
        </Card>
      </div>
    </div>
  );
};

export default DerivedParameters;
