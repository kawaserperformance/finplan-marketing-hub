
import React from 'react';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import EmptyBusinessState from '@/components/Financial/EmptyBusinessState';
import FinancialBusinessSelector from '@/components/Financial/FinancialBusinessSelector';
import InitialInvestmentCard from '@/components/Financial/InitialInvestmentCard';
import OperatingCostsCard from '@/components/Financial/OperatingCostsCard';
import CostBreakdownChart from '@/components/Financial/CostBreakdownChart';
import BreakevenAnalysisCard from '@/components/Financial/BreakevenAnalysisCard';
import ProfitTrendChart from '@/components/Financial/ProfitTrendChart';

interface FinancialContentProps {
  loading: boolean;
  businesses: {id: string, name: string}[];
  selectedBusinessId: string;
  formData: {
    initial_investment: number;
    monthly_operating_costs: number;
    breakeven_point: string;
  };
  products: any[];
  costBreakdown: {
    rent: number;
    utilities: number;
    salaries: number;
    marketing: number;
    other: number;
  };
  profitTrendData: any[];
  onSelectBusiness: (businessId: string) => void;
  onUpdateFormData: (field: string, value: number) => void;
  onUpdateCostBreakdown: (costBreakdown: any) => void;
  calculateTotalOperatingCosts: () => number;
  calculateAnnualExpenses: () => number;
  calculateExpectedAnnualProfit: () => number;
  calculatePaybackPeriod: () => number; // Added the missing property
}

const FinancialContent: React.FC<FinancialContentProps> = ({
  loading,
  businesses,
  selectedBusinessId,
  formData,
  products,
  costBreakdown,
  profitTrendData,
  onSelectBusiness,
  onUpdateFormData,
  onUpdateCostBreakdown,
  calculateTotalOperatingCosts,
  calculateAnnualExpenses,
  calculateExpectedAnnualProfit,
  calculatePaybackPeriod // Added the parameter to the destructuring
}) => {
  if (businesses.length === 0) {
    return <EmptyBusinessState />;
  }

  return (
    <>
      <FinancialBusinessSelector 
        onSelect={onSelectBusiness}
      />

      {loading ? (
        <div className="flex justify-center py-6">
          <LoadingSpinner size="medium" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <InitialInvestmentCard 
              initialInvestment={formData.initial_investment}
              onChange={(value) => onUpdateFormData('initial_investment', value)}
            />

            <OperatingCostsCard 
              costBreakdown={costBreakdown}
              onChange={onUpdateCostBreakdown}
              calculateTotalOperatingCosts={calculateTotalOperatingCosts}
              calculateAnnualExpenses={calculateAnnualExpenses}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <CostBreakdownChart costBreakdown={costBreakdown} />

            <BreakevenAnalysisCard 
              breakEvenPoint={formData.breakeven_point}
              products={products}
              calculateExpectedAnnualProfit={calculateExpectedAnnualProfit}
              initialInvestment={formData.initial_investment}
              calculatePaybackPeriod={calculatePaybackPeriod} // Pass the function to the component
            />
          </div>

          {/* رسم بياني لتوقعات الأرباح */}
          <ProfitTrendChart profitTrendData={profitTrendData} />
        </>
      )}
    </>
  );
};

export default FinancialContent;
