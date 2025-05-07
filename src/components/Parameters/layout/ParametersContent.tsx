
import React, { lazy, Suspense } from "react";
import { useParameters } from "@/contexts/ParametersContext";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import SaveParametersCard from "@/components/Parameters/layout/SaveParametersCard";
import { Card } from "@/components/ui/card";
import { ArrowDown } from "lucide-react";

// تحميل المكونات الرئيسية بشكل كسول
const ParametersTabs = lazy(() => import("./ParametersTabs"));
const ParameterAnalysis = lazy(() => import("@/components/Parameters/ParameterAnalysis"));

const ParametersContent: React.FC = () => {
  const { 
    activeTab, 
    saving, 
    hasErrors, 
    showSuccess, 
    handleSave 
  } = useParameters();

  return (
    <div className="animate-fade-in space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <Suspense fallback={<Card className="p-6 h-64 flex items-center justify-center bg-muted/20"><LoadingSpinner size="medium" /></Card>}>
            <ParametersTabs />
          </Suspense>
          
          <div className="flex justify-center">
            <div className="bg-muted/40 p-2 rounded-full shadow-sm">
              <ArrowDown className="h-6 w-6 text-primary animate-bounce" />
            </div>
          </div>
          
          <SaveParametersCard 
            saving={saving} 
            hasErrors={hasErrors}
            showSuccess={showSuccess}
            onSave={handleSave}
          />
        </div>
        
        <div className="lg:col-span-1">
          <div className="sticky top-4">
            <Suspense fallback={<Card className="p-6 h-full min-h-[400px] flex items-center justify-center bg-muted/20"><LoadingSpinner size="medium" /></Card>}>
              <ParameterAnalysis />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParametersContent;
