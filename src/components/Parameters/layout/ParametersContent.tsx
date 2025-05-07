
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
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3 space-y-6">
        <Suspense fallback={<Card className="p-6"><LoadingSpinner size="medium" /></Card>}>
          <ParametersTabs />
        </Suspense>
        
        <div className="flex justify-center">
          <ArrowDown className="h-6 w-6 text-muted-foreground animate-bounce" />
        </div>
        
        <SaveParametersCard 
          saving={saving} 
          hasErrors={hasErrors}
          showSuccess={showSuccess}
          onSave={handleSave}
        />
      </div>
      
      <div className="lg:col-span-1">
        <Suspense fallback={<Card className="p-6 h-full"><LoadingSpinner size="medium" /></Card>}>
          <ParameterAnalysis />
        </Suspense>
      </div>
    </div>
  );
};

export default ParametersContent;
