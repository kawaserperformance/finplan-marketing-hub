
import React, { lazy, Suspense } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { useParameters } from "@/contexts/ParametersContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BarChart3, Calculator, TrendingUp } from "lucide-react";

// تحميل المكون الأساسي فقط
const BasicParametersTab = lazy(() => import("@/components/Parameters/tabs/BasicParametersTab"));

const ParametersTabs: React.FC = () => {
  const { activeTab, setActiveTab } = useParameters();

  return (
    <Card className="border-none shadow-lg bg-gradient-to-br from-card to-muted/20">
      <CardHeader className="pb-0">
        <CardTitle className="flex items-center text-2xl">
          <BarChart3 className="h-6 w-6 mr-2 text-primary" />
          المعلمات الحسابية
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <TooltipProvider>
          <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-1 mb-6 shadow-sm">
              <TabsTrigger value="basic" className="text-sm md:text-base py-3 flex items-center gap-2">
                <Calculator className="h-4 w-4" />
                معلمات أساسية
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="basic" className="mt-4 animate-fade-in">
              <Suspense fallback={<div className="flex justify-center py-12"><LoadingSpinner size="medium" /></div>}>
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
