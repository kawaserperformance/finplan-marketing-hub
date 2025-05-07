
import React from 'react';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import FinancialBusinessSelector from '@/components/Financial/FinancialBusinessSelector';
import InitialInvestmentCard from '@/components/Financial/InitialInvestmentCard';
import OperatingCostsCard from '@/components/Financial/OperatingCostsCard';
import CostDistributionPieChart from '@/components/Financial/CostDistributionPieChart';
import BreakevenAnalysisCard from '@/components/Financial/BreakevenAnalysisCard';
import ProfitTrendChart from '@/components/Financial/ProfitTrendChart';
import ProfitForecastChart from '@/components/Financial/ProfitForecastChart';
import { CostBreakdown } from './types';
import FinancialMetricsCard from './FinancialMetricsCard';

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
  costBreakdown: CostBreakdown;
  profitTrendData: any[];
  forecastData: any[];
  onSelectBusiness: (businessId: string) => void;
  onUpdateFormData: (field: string, value: number) => void;
  onUpdateCostBreakdown: (costBreakdown: CostBreakdown) => void;
  calculateTotalOperatingCosts: () => number;
  calculateAnnualExpenses: () => number;
  calculateExpectedAnnualProfit: () => number;
  calculatePaybackPeriod: () => number;
  formatCurrency: (value: number) => string;
}

const FinancialContent: React.FC<FinancialContentProps> = ({
  loading,
  businesses,
  selectedBusinessId,
  formData,
  products,
  costBreakdown,
  profitTrendData,
  forecastData,
  onSelectBusiness,
  onUpdateFormData,
  onUpdateCostBreakdown,
  calculateTotalOperatingCosts,
  calculateAnnualExpenses,
  calculateExpectedAnnualProfit,
  calculatePaybackPeriod,
  formatCurrency
}) => {
  if (!selectedBusinessId) {
    return (
      <div className="flex justify-center items-center py-12">
        <FinancialBusinessSelector 
          businesses={businesses}
          selectedBusinessId={selectedBusinessId}
          onSelect={onSelectBusiness}
        />
      </div>
    );
  }

  // حساب المؤشرات المالية الرئيسية
  const totalOperatingCosts = calculateTotalOperatingCosts();
  const annualExpenses = calculateAnnualExpenses();
  const expectedAnnualProfit = calculateExpectedAnnualProfit();
  const paybackPeriod = calculatePaybackPeriod();
  
  // حساب معدل العائد على الاستثمار
  const roi = formData.initial_investment > 0 
    ? (expectedAnnualProfit / formData.initial_investment) * 100 
    : 0;

  return (
    <>
      <FinancialBusinessSelector 
        businesses={businesses}
        selectedBusinessId={selectedBusinessId}
        onSelect={onSelectBusiness}
      />

      {loading ? (
        <div className="flex justify-center py-6">
          <LoadingSpinner size="medium" />
        </div>
      ) : (
        <>
          {/* المؤشرات المالية الرئيسية */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <FinancialMetricsCard
              title="الاستثمار الأولي"
              value={formatCurrency(formData.initial_investment)}
              icon="coins"
            />
            <FinancialMetricsCard
              title="التكلفة الشهرية"
              value={formatCurrency(totalOperatingCosts)}
              description={`${formatCurrency(annualExpenses)} سنوياً`}
              icon="trending"
            />
            <FinancialMetricsCard
              title="الربح السنوي المتوقع"
              value={formatCurrency(expectedAnnualProfit)}
              trend={expectedAnnualProfit > 0 ? 'up' : 'down'}
              icon="trending"
            />
            <FinancialMetricsCard
              title="فترة استرداد رأس المال"
              value={`${paybackPeriod.toFixed(1)} شهر`}
              description={`ROI: ${roi.toFixed(1)}% سنوياً`}
              icon="clock"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
            <div className="col-span-1 md:col-span-5">
              <InitialInvestmentCard 
                initialInvestment={formData.initial_investment}
                onChange={(value) => onUpdateFormData('initial_investment', value)}
                formatCurrency={formatCurrency}
              />
            </div>

            <div className="col-span-1 md:col-span-7">
              <OperatingCostsCard 
                costBreakdown={costBreakdown}
                onChange={onUpdateCostBreakdown}
                calculateTotalOperatingCosts={calculateTotalOperatingCosts}
                calculateAnnualExpenses={calculateAnnualExpenses}
                formatCurrency={formatCurrency}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
            <div className="col-span-1 md:col-span-5">
              <CostDistributionPieChart costBreakdown={costBreakdown} />
            </div>

            <div className="col-span-1 md:col-span-7">
              <BreakevenAnalysisCard 
                breakEvenPoint={formData.breakeven_point}
                products={products}
                calculateExpectedAnnualProfit={calculateExpectedAnnualProfit}
                initialInvestment={formData.initial_investment}
                calculatePaybackPeriod={calculatePaybackPeriod}
                formatCurrency={formatCurrency}
              />
            </div>
          </div>

          {/* رسومات بيانية للتوقعات والاتجاهات */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ProfitTrendChart 
              profitTrendData={profitTrendData} 
              formatCurrency={formatCurrency}
            />
            
            <ProfitForecastChart 
              data={forecastData}
              title="التوقعات المالية"
            />
          </div>
        </>
      )}
    </>
  );
};

export default FinancialContent;
