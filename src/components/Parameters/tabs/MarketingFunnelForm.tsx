
import React from "react";
import { MarketingFunnel } from "@/components/Parameters";
import { BusinessParametersFormData, ValidationErrors } from "@/hooks/useBusinessParametersForm";

interface MarketingFunnelFormProps {
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  updateFormData: (name: keyof BusinessParametersFormData, value: number) => void;
}

const MarketingFunnelForm: React.FC<MarketingFunnelFormProps> = ({
  formData,
  errors,
  setFormData,
  updateFormData
}) => {
  return (
    <MarketingFunnel 
      formData={formData} 
      errors={errors}
      setFormData={setFormData}
      updateFormData={updateFormData}
    />
  );
};

export default MarketingFunnelForm;
