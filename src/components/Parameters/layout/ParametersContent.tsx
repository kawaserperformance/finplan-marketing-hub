
import React, { lazy, Suspense } from "react";
import { BusinessParametersFormData, ValidationErrors } from "@/hooks/useBusinessParametersForm";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import SaveParametersCard from "@/components/Parameters/layout/SaveParametersCard";

// تحميل المكونات بشكل كسول
const ParametersTabs = lazy(() => import("./ParametersTabs"));
const ParameterAnalysis = lazy(() => import("@/components/Parameters/ParameterAnalysis"));

interface ParametersContentProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  updateFormData: (name: keyof BusinessParametersFormData, value: number) => void;
  saving: boolean;
  hasErrors: boolean;
  showSuccess: boolean;
  onSave: () => Promise<void>;
}

const ParametersContent: React.FC<ParametersContentProps> = ({
  activeTab,
  setActiveTab,
  formData,
  errors,
  setFormData,
  updateFormData,
  saving,
  hasErrors,
  showSuccess,
  onSave
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3">
        <Suspense fallback={<LoadingSpinner size="medium" className="py-12" />}>
          <ParametersTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            formData={formData}
            errors={errors}
            setFormData={setFormData}
            updateFormData={updateFormData}
          />
        </Suspense>
        
        <SaveParametersCard 
          saving={saving} 
          hasErrors={hasErrors}
          showSuccess={showSuccess}
          onSave={onSave}
        />
      </div>
      
      <div className="lg:col-span-1">
        <Suspense fallback={<LoadingSpinner size="small" className="w-full py-8" />}>
          <ParameterAnalysis formData={formData} />
        </Suspense>
      </div>
    </div>
  );
};

export default ParametersContent;
