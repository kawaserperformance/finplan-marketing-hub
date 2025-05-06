
import React, { lazy, Suspense } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { calculateSellingPrice, calculateBreakEvenPoint } from "@/utils/parameterCalculations";

// تحميل مكونات الرسوم البيانية بشكل كسول
const BreakEvenChart = lazy(() => import("@/components/Parameters/analysis/BreakEvenChart"));
const CostDistributionChart = lazy(() => import("@/components/Parameters/analysis/CostDistributionChart"));

interface BasicParametersChartsProps {
  monthlyUnits: number;
  unitDirectCost: number;
  monthlyFixedCost: number;
  profitMarginPercentage: number;
  variableCostPercentage: number;
}

const BasicParametersCharts: React.FC<BasicParametersChartsProps> = ({
  monthlyUnits,
  unitDirectCost,
  monthlyFixedCost,
  profitMarginPercentage,
  variableCostPercentage
}) => {
  // الحسابات المشتقة
  const sellingPrice = calculateSellingPrice(unitDirectCost, profitMarginPercentage);
  const breakEvenPoint = calculateBreakEvenPoint(
    monthlyFixedCost,
    unitDirectCost,
    profitMarginPercentage,
    variableCostPercentage
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Suspense fallback={<LoadingSpinner size="small" className="h-64" />}>
        <BreakEvenChart 
          breakEvenPoint={breakEvenPoint}
          monthlyUnits={monthlyUnits}
          sellingPrice={sellingPrice}
          unitDirectCost={unitDirectCost}
          fixedCost={monthlyFixedCost}
        />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner size="small" className="h-64" />}>
        <CostDistributionChart 
          monthlyUnits={monthlyUnits}
          unitDirectCost={unitDirectCost}
          monthlyFixedCost={monthlyFixedCost}
          variableCostPercentage={variableCostPercentage}
          sellingPrice={sellingPrice}
        />
      </Suspense>
    </div>
  );
};

export default BasicParametersCharts;
