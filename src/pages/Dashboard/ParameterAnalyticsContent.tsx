
import React from 'react';
import { useParameters } from '@/contexts/ParametersContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { BreakEvenAnalysisTab } from '@/components/Parameters/analysis/tabs/BreakEvenAnalysisTab';
import { CostAnalysisTab } from '@/components/Parameters/analysis/tabs/CostAnalysisTab';
import { ROIAnalysisTab } from '@/components/Parameters/analysis/tabs/ROIAnalysisTab';
import { ParameterAnalyticsHeader } from '@/components/Parameters/analysis/ParameterAnalyticsHeader';
import { NoParametersWarning } from '@/components/Parameters/analysis/NoParametersWarning';

const ParameterAnalyticsContent = () => {
  const { loading, formData } = useParameters();

  // تحقق مما إذا كانت البيانات كافية للتحليل
  const hasRequiredData = formData.monthly_units > 0 && formData.unit_direct_cost > 0 && formData.monthly_fixed_cost > 0;

  if (loading) {
    return (
      <div className="w-full h-full min-h-[400px] flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <ParameterAnalyticsHeader />

      {!hasRequiredData ? (
        <NoParametersWarning />
      ) : (
        <Card>
          <CardContent className="pt-6">
            <Tabs defaultValue="break-even" className="w-full">
              <TabsList className="w-full mb-6 grid grid-cols-3">
                <TabsTrigger value="break-even">تحليل نقطة التعادل</TabsTrigger>
                <TabsTrigger value="cost-analysis">تحليل التكاليف</TabsTrigger>
                <TabsTrigger value="roi-analysis">تحليل العائد على الاستثمار</TabsTrigger>
              </TabsList>

              <TabsContent value="break-even" className="space-y-6">
                <BreakEvenAnalysisTab />
              </TabsContent>

              <TabsContent value="cost-analysis" className="space-y-6">
                <CostAnalysisTab />
              </TabsContent>

              <TabsContent value="roi-analysis" className="space-y-6">
                <ROIAnalysisTab />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ParameterAnalyticsContent;
