
import React, { lazy, Suspense } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

// تحميل المكونات بشكل كسول
const PricingBreakEvenCard = lazy(() => import('./PricingBreakEvenCard').then(module => ({ default: module.PricingBreakEvenCard })));
const ProfitInvestmentCard = lazy(() => import('./ProfitInvestmentCard').then(module => ({ default: module.ProfitInvestmentCard })));

interface AnalysisCardsProps {
  sellingPrice: number;
  breakEvenPoint: number;
  monthlyProfit: number;
  investmentReturn: number;
}

export const AnalysisCards: React.FC<AnalysisCardsProps> = ({
  sellingPrice,
  breakEvenPoint,
  monthlyProfit,
  investmentReturn
}) => {
  return (
    <>
      <div className="grid md:grid-cols-2 gap-6">
        <Suspense fallback={<LoadingSpinner size="small" className="h-24" />}>
          <PricingBreakEvenCard 
            sellingPrice={sellingPrice} 
            breakEvenPoint={breakEvenPoint} 
          />
        </Suspense>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Suspense fallback={<LoadingSpinner size="small" className="h-24" />}>
          <ProfitInvestmentCard 
            monthlyProfit={monthlyProfit}
            investmentReturn={investmentReturn}
          />
        </Suspense>
      </div>
    </>
  );
};

export default AnalysisCards;
