
import React, { lazy, Suspense, useMemo } from "react";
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
  // استخدام useMemo لحساب القيم المشتقة لتجنب إعادة الحساب عند إعادة الرندر
  const { sellingPrice, breakEvenPoint } = useMemo(() => {
    return {
      sellingPrice: calculateSellingPrice(unitDirectCost, profitMarginPercentage),
      breakEvenPoint: calculateBreakEvenPoint(
        monthlyFixedCost,
        unitDirectCost,
        profitMarginPercentage,
        variableCostPercentage
      )
    };
  }, [unitDirectCost, profitMarginPercentage, monthlyFixedCost, variableCostPercentage]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
      <div className="w-full min-h-[300px] md:min-h-[350px]">
        <Suspense fallback={<LoadingSpinner size="small" className="h-64" />}>
          <BreakEvenChart 
            breakEvenPoint={breakEvenPoint}
            monthlyUnits={monthlyUnits}
            sellingPrice={sellingPrice}
            unitDirectCost={unitDirectCost}
            fixedCost={monthlyFixedCost}
          />
        </Suspense>
      </div>
      
      <div className="w-full min-h-[300px] md:min-h-[350px]">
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
    </div>
  );
};

export default BasicParametersCharts;
