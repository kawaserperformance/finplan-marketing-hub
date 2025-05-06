
import React from "react";
import { BasicParameters } from "@/components/Parameters";
import { BusinessParametersFormData, ValidationErrors } from "@/hooks/useBusinessParametersForm";

interface BasicParametersFormProps {
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  updateFormData: (name: keyof BusinessParametersFormData, value: number) => void;
}

const BasicParametersForm: React.FC<BasicParametersFormProps> = ({
  formData,
  errors,
  setFormData,
  updateFormData
}) => {
  return (
    <BasicParameters 
      formData={formData} 
      errors={errors}
      setFormData={setFormData}
      updateFormData={updateFormData}
    />
  );
};

export default BasicParametersForm;
