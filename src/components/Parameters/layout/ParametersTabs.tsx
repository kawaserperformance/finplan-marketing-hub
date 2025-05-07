
import React, { lazy, Suspense } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { useParameters } from "@/contexts/ParametersContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

// تحميل المكون الأساسي فقط
const BasicParametersTab = lazy(() => import("@/components/Parameters/tabs/BasicParametersTab"));

const ParametersTabs: React.FC = () => {
  const { activeTab, setActiveTab } = useParameters();

  return (
    <Card>
      <CardHeader className="pb-0">
        <CardTitle className="flex items-center">
          <BarChart3 className="h-5 w-5 ml-2 text-primary" />
          المعلمات الحسابية
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <TooltipProvider>
          <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-1 mb-6">
              <TabsTrigger value="basic" className="text-sm md:text-base">
                معلمات أساسية
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="basic" className="mt-4">
              <Suspense fallback={<LoadingSpinner size="medium" className="py-12" />}>
                <BasicParametersTab />
              </Suspense>
            </TabsContent>
          </Tabs>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
};

export default ParametersTabs;
