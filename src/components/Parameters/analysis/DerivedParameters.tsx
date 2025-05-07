
import React from 'react';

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
    <div className="space-y-2">
      <h3 className="font-semibold">المعلمات الإضافية المشتقة:</h3>
      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <p className="text-sm font-medium">إجمالي المبيعات الشهرية:</p>
          <p className="text-lg font-bold">
            {derivedMetrics.monthlySales.toFixed(2)} ريال
          </p>
        </div>
        <div>
          <p className="text-sm font-medium">إجمالي التكاليف المباشرة الشهرية:</p>
          <p className="text-lg font-bold">
            {derivedMetrics.monthlyDirectCosts.toFixed(2)} ريال
          </p>
        </div>
        <div>
          <p className="text-sm font-medium">نسبة هامش الربح الإجمالية:</p>
          <p className="text-lg font-bold">
            {derivedMetrics.profitMarginPercentage}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default DerivedParameters;
