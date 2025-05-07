
import React, { lazy, Suspense } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { useParameters } from "@/contexts/ParametersContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Calculator, Settings, TrendingUp } from "lucide-react";

// تحميل المكونات بشكل كسول
const BasicParametersTab = lazy(() => import("@/components/Parameters/tabs/BasicParametersTab"));
const MarketingParametersTab = lazy(() => import("@/components/Parameters/tabs/MarketingParametersTab"));

const ParametersTabs: React.FC = () => {
  const { activeTab, setActiveTab } = useParameters();

  return (
    <Card className="border shadow-lg bg-gradient-to-br from-background to-muted/10 hover:shadow-xl transition-all">
      <CardHeader className="pb-0">
        <CardTitle className="flex items-center text-2xl">
          <Calculator className="h-6 w-6 mr-2 text-primary" />
          المعلمات الحسابية
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <TooltipProvider>
          <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2 mb-6 shadow-sm">
              <TabsTrigger value="basic" className="text-sm md:text-base py-3 flex items-center gap-2">
                <Settings className="h-4 w-4" />
                معلمات أساسية
              </TabsTrigger>
              <TabsTrigger value="marketing" className="text-sm md:text-base py-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                معلمات التسويق
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="basic" className="mt-4 animate-fade-in">
              <Suspense fallback={<div className="flex justify-center py-12"><LoadingSpinner size="medium" /></div>}>
                <BasicParametersTab />
              </Suspense>
            </TabsContent>

            <TabsContent value="marketing" className="mt-4 animate-fade-in">
              <Suspense fallback={<div className="flex justify-center py-12"><LoadingSpinner size="medium" /></div>}>
                <MarketingParametersTab />
              </Suspense>
            </TabsContent>
          </Tabs>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
};

export default ParametersTabs;
