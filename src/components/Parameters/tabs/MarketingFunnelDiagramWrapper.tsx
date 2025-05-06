
import React, { lazy, Suspense } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

// تحميل مكون FunnelDiagram بشكل كسول
const MarketingFunnelDiagram = lazy(() => import("@/components/Marketing/MarketingFunnelDiagram"));

interface MarketingFunnelDiagramWrapperProps {
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
}

const MarketingFunnelDiagramWrapper: React.FC<MarketingFunnelDiagramWrapperProps> = ({
  tofuPercentage,
  mofuPercentage,
  bofuPercentage
}) => {
  return (
    <Suspense fallback={<LoadingSpinner size="small" className="h-64" />}>
      <MarketingFunnelDiagram 
        tofuPercentage={tofuPercentage}
        mofuPercentage={mofuPercentage}
        bofuPercentage={bofuPercentage}
      />
    </Suspense>
  );
};

export default MarketingFunnelDiagramWrapper;
