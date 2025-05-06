
import React from "react";
import { MarketingFunnel } from "@/components/Parameters";
import ParameterProgress from "@/components/Parameters/ParameterProgress";
import ParameterPresets from "@/components/Parameters/tools/ParameterPresets";
import MarketingFunnelDiagram from "@/components/Marketing/MarketingFunnelDiagram";
import ParameterTips from "@/components/Parameters/tips/ParameterTips";
import { BusinessParametersFormData, ValidationErrors } from "@/hooks/useBusinessParametersForm";

interface MarketingParametersTabProps {
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  updateFormData: (name: keyof BusinessParametersFormData, value: number) => void;
  activeTab: string;
}

const MarketingParametersTab: React.FC<MarketingParametersTabProps> = ({
  formData,
  errors,
  setFormData,
  updateFormData,
  activeTab
}) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MarketingFunnel 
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
        <MarketingFunnelDiagram 
          tofuPercentage={formData.tofu_percentage}
          mofuPercentage={formData.mofu_percentage}
          bofuPercentage={formData.bofu_percentage}
        />
        <div className="md:col-span-1 lg:col-span-1">
          <ParameterTips activeTab={activeTab} />
        </div>
      </div>
    </div>
  );
};

export default MarketingParametersTab;
