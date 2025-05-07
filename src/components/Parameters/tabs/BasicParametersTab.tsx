
import React, { lazy, Suspense } from "react";
import { useParameters } from "@/contexts/ParametersContext";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import BasicParameters from "@/components/Parameters/BasicParameters";
import ParameterProgress from "@/components/Parameters/ParameterProgress";
import ParameterPresets from "@/components/Parameters/tools/ParameterPresets";
import ParameterTips from "@/components/Parameters/tips/ParameterTips";
import { Card } from "@/components/ui/card";

// تحميل المكونات بشكل كسول
const AnalysisCharts = lazy(() => import("./BasicParametersCharts"));
const InvestmentReturnSection = lazy(() => import("./InvestmentReturnSection"));

const BasicParametersTab: React.FC = () => {
  const { formData, errors, setFormData, updateFormData, activeTab } = useParameters();

  return (
    <div className="space-y-8">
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
            <Card className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
              <ParameterProgress 
                formData={formData}
                errors={errors}
                activeTab={activeTab}
              />
            </Card>
            
            <Card className="p-4">
              <ParameterPresets
                formData={formData}
                setFormData={setFormData}
                activeTab={activeTab}
              />
            </Card>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-4">
            <Suspense fallback={<LoadingSpinner size="small" className="h-64" />}>
              <AnalysisCharts 
                monthlyUnits={formData.monthly_units}
                unitDirectCost={formData.unit_direct_cost}
                monthlyFixedCost={formData.monthly_fixed_cost}
                profitMarginPercentage={formData.profit_margin_percentage}
                variableCostPercentage={formData.variable_cost_percentage}
              />
            </Suspense>
          </Card>
          
          <Card className="p-4 mt-6">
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
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="p-4 h-full">
            <ParameterTips activeTab={activeTab} />
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BasicParametersTab;
