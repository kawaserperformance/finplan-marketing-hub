
import React, { lazy, Suspense } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { calculateMonthlyProfit } from "@/utils/parameterCalculations";

// تحميل مكون الرسم البياني بشكل كسول
const InvestmentReturnChart = lazy(() => import("@/components/Parameters/analysis/InvestmentReturnChart"));

interface InvestmentReturnSectionProps {
  monthlyUnits: number;
  unitDirectCost: number;
  monthlyFixedCost: number;
  profitMarginPercentage: number;
  variableCostPercentage: number;
  initialInvestment: number;
}

const InvestmentReturnSection: React.FC<InvestmentReturnSectionProps> = ({
  monthlyUnits,
  unitDirectCost,
  monthlyFixedCost,
  profitMarginPercentage,
  variableCostPercentage,
  initialInvestment
}) => {
  // حساب الربح الشهري
  const monthlyProfit = calculateMonthlyProfit(
    monthlyUnits,
    unitDirectCost,
    monthlyFixedCost,
    profitMarginPercentage,
    variableCostPercentage
  );

  // حساب العائد على الاستثمار
  const investmentReturn = initialInvestment > 0 && monthlyProfit > 0 
    ? initialInvestment / (monthlyProfit * 12) 
    : 0;

  return (
    <div className="mt-6">
      <Suspense fallback={<LoadingSpinner size="small" className="h-64" />}>
        <InvestmentReturnChart 
          initialInvestment={initialInvestment}
          monthlyProfit={monthlyProfit}
          investmentReturn={investmentReturn}
        />
      </Suspense>
    </div>
  );
};

export default InvestmentReturnSection;
