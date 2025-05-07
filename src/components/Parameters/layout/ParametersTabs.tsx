
import React, { lazy, Suspense } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { useParameters } from "@/contexts/ParametersContext";

// تحميل المكونات بشكل كسول
const BasicParametersTab = lazy(() => import("@/components/Parameters/tabs/BasicParametersTab"));
const MarketingParametersTab = lazy(() => import("@/components/Parameters/tabs/MarketingParametersTab"));

const ParametersTabs: React.FC = () => {
  const { activeTab, setActiveTab } = useParameters();

  return (
    <TooltipProvider>
      <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="basic" className="text-sm md:text-base">معلمات أساسية</TabsTrigger>
          <TabsTrigger value="marketing" className="text-sm md:text-base">معلمات التسويق</TabsTrigger>
        </TabsList>
        
        <TabsContent value="basic" className="mt-0">
          <Suspense fallback={<LoadingSpinner size="medium" className="py-12" />}>
            <BasicParametersTab />
          </Suspense>
        </TabsContent>
        
        <TabsContent value="marketing" className="mt-0">
          <Suspense fallback={<LoadingSpinner size="medium" className="py-12" />}>
            <MarketingParametersTab />
          </Suspense>
        </TabsContent>
      </Tabs>
    </TooltipProvider>
  );
};

export default ParametersTabs;
