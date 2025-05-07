
import React from "react";
import CostParametersCard from "./CostParametersCard";
import ProfitabilityParametersCard from "./ProfitabilityParametersCard";
import { BusinessParametersFormData, ValidationErrors } from "./types";

interface BasicParametersProps {
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  updateFormData?: (name: keyof BusinessParametersFormData, value: number) => void;
}

const BasicParameters = ({ formData, errors, setFormData, updateFormData }: BasicParametersProps) => {
  const handleInputChange = (field: keyof BusinessParametersFormData, value: number) => {
    if (updateFormData) {
            console.log(field, value)

      updateFormData(field, value);
    } else {
      setFormData({ ...formData, [field]: value });
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <CostParametersCard 
        formData={formData}
        errors={errors}
        updateFormData={handleInputChange}
      />
      <ProfitabilityParametersCard 
        formData={formData}
        errors={errors}
        updateFormData={handleInputChange}
      />
    </div>
  );
};

export default BasicParameters;
