
import React, { lazy, Suspense } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

// تحميل المكونات بشكل كسول
const DerivedParameters = lazy(() => import('./DerivedParameters').then(module => ({ default: module.DerivedParameters })));

interface DerivedParametersWrapperProps {
  monthlySales: number;
  monthlyDirectCosts: number;
  profitMarginPercentage: string;
}

export const DerivedParametersWrapper: React.FC<DerivedParametersWrapperProps> = ({
  monthlySales,
  monthlyDirectCosts,
  profitMarginPercentage
}) => {
  const derivedMetrics = {
    monthlySales,
    monthlyDirectCosts,
    profitMarginPercentage
  };

  return (
    <Suspense fallback={<LoadingSpinner size="small" className="h-24" />}>
      <DerivedParameters derivedMetrics={derivedMetrics} />
    </Suspense>
  );
};

export default DerivedParametersWrapper;
