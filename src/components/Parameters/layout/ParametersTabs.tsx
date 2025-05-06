
import React, { lazy, Suspense } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { BusinessParametersFormData, ValidationErrors } from "@/hooks/useBusinessParametersForm";

// تحميل المكونات بشكل كسول
const BasicParametersTab = lazy(() => import("@/components/Parameters/tabs/BasicParametersTab"));
const MarketingParametersTab = lazy(() => import("@/components/Parameters/tabs/MarketingParametersTab"));

interface ParametersTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  updateFormData: (name: keyof BusinessParametersFormData, value: number) => void;
}

const ParametersTabs: React.FC<ParametersTabsProps> = ({
  activeTab,
  setActiveTab,
  formData,
  errors,
  setFormData,
  updateFormData
}) => {
  return (
    <TooltipProvider>
      <Tabs defaultValue="basic" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="basic" className="text-sm md:text-base">معلمات أساسية</TabsTrigger>
          <TabsTrigger value="marketing" className="text-sm md:text-base">معلمات التسويق</TabsTrigger>
        </TabsList>
        
        <TabsContent value="basic" className="space-y-6">
          <Suspense fallback={<LoadingSpinner size="medium" className="py-12" />}>
            <BasicParametersTab
              formData={formData}
              errors={errors}
              setFormData={setFormData}
              updateFormData={updateFormData}
              activeTab={activeTab}
            />
          </Suspense>
        </TabsContent>
        
        <TabsContent value="marketing" className="space-y-6">
          <Suspense fallback={<LoadingSpinner size="medium" className="py-12" />}>
            <MarketingParametersTab
              formData={formData}
              errors={errors}
              setFormData={setFormData}
              updateFormData={updateFormData}
              activeTab={activeTab}
            />
          </Suspense>
        </TabsContent>
      </Tabs>
    </TooltipProvider>
  );
};

export default ParametersTabs;
