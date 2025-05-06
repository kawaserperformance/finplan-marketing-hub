
import React, { lazy, Suspense } from "react";
import { BasicParameters } from "@/components/Parameters";
import ParameterProgress from "@/components/Parameters/ParameterProgress";
import ParameterPresets from "@/components/Parameters/tools/ParameterPresets";
import ParameterTips from "@/components/Parameters/tips/ParameterTips";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { BusinessParametersFormData, ValidationErrors } from "@/hooks/useBusinessParametersForm";
import { calculateSellingPrice, calculateBreakEvenPoint, calculateMonthlyProfit } from "@/utils/parameterCalculations";

// تحميل مكونات الرسوم البيانية بشكل كسول
const BreakEvenChart = lazy(() => import("@/components/Parameters/analysis/BreakEvenChart"));
const CostDistributionChart = lazy(() => import("@/components/Parameters/analysis/CostDistributionChart"));
const InvestmentReturnChart = lazy(() => import("@/components/Parameters/analysis/InvestmentReturnChart"));

interface BasicParametersTabProps {
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  updateFormData: (name: keyof BusinessParametersFormData, value: number) => void;
  activeTab: string;
}

const BasicParametersTab: React.FC<BasicParametersTabProps> = ({
  formData,
  errors,
  setFormData,
  updateFormData,
  activeTab
}) => {
  // الحسابات المشتقة
  const sellingPrice = calculateSellingPrice(formData.unit_direct_cost, formData.profit_margin_percentage);
  const breakEvenPoint = calculateBreakEvenPoint(
    formData.monthly_fixed_cost,
    formData.unit_direct_cost,
    formData.profit_margin_percentage,
    formData.variable_cost_percentage
  );
  const monthlyProfit = calculateMonthlyProfit(
    formData.monthly_units,
    formData.unit_direct_cost,
    formData.monthly_fixed_cost,
    formData.profit_margin_percentage,
    formData.variable_cost_percentage
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BasicParameters 
            formData={formData} 
            errors={errors}
            setFormData={setFormData}
            updateFormData={updateFormData}
          />
        </div>
        <div>
          <div className="space-y-6">
            <ParameterProgress 
              formData={formData}
              errors={errors}
              activeTab={activeTab}
            />
            
            <ParameterPresets
              formData={formData}
              setFormData={setFormData}
              activeTab={activeTab}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Suspense fallback={<LoadingSpinner size="small" className="h-64" />}>
              <BreakEvenChart 
                breakEvenPoint={breakEvenPoint}
                monthlyUnits={formData.monthly_units}
                sellingPrice={sellingPrice}
                unitDirectCost={formData.unit_direct_cost}
                fixedCost={formData.monthly_fixed_cost}
              />
            </Suspense>
            
            <Suspense fallback={<LoadingSpinner size="small" className="h-64" />}>
              <CostDistributionChart 
                monthlyUnits={formData.monthly_units}
                unitDirectCost={formData.unit_direct_cost}
                monthlyFixedCost={formData.monthly_fixed_cost}
                variableCostPercentage={formData.variable_cost_percentage}
                sellingPrice={sellingPrice}
              />
            </Suspense>
          </div>
          
          <div className="mt-6">
            <Suspense fallback={<LoadingSpinner size="small" className="h-64" />}>
              <InvestmentReturnChart 
                initialInvestment={formData.initial_investment}
                monthlyProfit={monthlyProfit}
                investmentReturn={formData.initial_investment > 0 && monthlyProfit > 0 
                  ? formData.initial_investment / (monthlyProfit * 12) 
                  : 0}
              />
            </Suspense>
          </div>
        </div>

        <div className="lg:col-span-1">
          <ParameterTips activeTab={activeTab} />
        </div>
      </div>
    </div>
  );
};

export default BasicParametersTab;
