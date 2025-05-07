
import React, { lazy, Suspense } from "react";
import { useParameters } from "@/contexts/ParametersContext";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import BasicParameters from "@/components/Parameters/BasicParameters";
import ParameterProgress from "@/components/Parameters/ParameterProgress";
import ParameterPresets from "@/components/Parameters/tools/ParameterPresets";
import ParameterTips from "@/components/Parameters/tips/ParameterTips";

// تحميل المكونات بشكل كسول
const AnalysisCharts = lazy(() => import("./BasicParametersCharts"));
const InvestmentReturnSection = lazy(() => import("./InvestmentReturnSection"));

const BasicParametersTab: React.FC = () => {
  const { formData, errors, setFormData, updateFormData, activeTab } = useParameters();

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
          <Suspense fallback={<LoadingSpinner size="small" className="h-64" />}>
            <AnalysisCharts 
              monthlyUnits={formData.monthly_units}
              unitDirectCost={formData.unit_direct_cost}
              monthlyFixedCost={formData.monthly_fixed_cost}
              profitMarginPercentage={formData.profit_margin_percentage}
              variableCostPercentage={formData.variable_cost_percentage}
            />
          </Suspense>
          
          <Suspense fallback={<LoadingSpinner size="small" className="h-64" />}>
            <InvestmentReturnSection 
              monthlyUnits={formData.monthly_units}
              unitDirectCost={formData.unit_direct_cost}
              monthlyFixedCost={formData.monthly_fixed_cost}
              profitMarginPercentage={formData.profit_margin_percentage}
              variableCostPercentage={formData.variable_cost_percentage}
              initialInvestment={formData.initial_investment}
            />
          </Suspense>
        </div>

        <div className="lg:col-span-1">
          <ParameterTips activeTab={activeTab} />
        </div>
      </div>
    </div>
  );
};

export default BasicParametersTab;
