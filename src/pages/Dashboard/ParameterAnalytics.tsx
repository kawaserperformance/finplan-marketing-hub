
import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useBusiness } from '@/hooks/useBusiness';
import { useBusinessParameters, BusinessParameters } from '@/hooks/useBusinessParameters';
import { Card, CardContent } from '@/components/ui/card';
import BusinessSelector from '@/components/shared/BusinessSelector';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ParametersProvider } from '@/contexts/ParametersContext';
import { ParameterAnalyticsHeader } from '@/components/Parameters/analysis/ParameterAnalyticsHeader';
import { BreakEvenAnalysisTab } from '@/components/Parameters/analysis/tabs/BreakEvenAnalysisTab';
import { CostAnalysisTab } from '@/components/Parameters/analysis/tabs/CostAnalysisTab';
import { ROIAnalysisTab } from '@/components/Parameters/analysis/tabs/ROIAnalysisTab';
import { NoParametersWarning } from '@/components/Parameters/analysis/NoParametersWarning';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

const ParameterAnalytics: React.FC = () => {
  const { user } = useAuth();
  const [selectedTab, setSelectedTab] = useState<string>("break-even");
  const { businesses, selectedBusinessId, setSelectedBusinessId } = useBusiness(user?.id);
  const { businessParams, loading: loadingParams } = useBusinessParameters(selectedBusinessId);

  const hasParameters = !!businessParams;

  const handleBusinessChange = (id: string) => {
    setSelectedBusinessId(id);
  };

  return (
    <ParametersProvider>
      <div className="container py-6 space-y-6">
        <ParameterAnalyticsHeader />

        <Card className="shadow-md">
          <CardContent className="p-4">
            <BusinessSelector
              businesses={businesses}
              selectedBusinessId={selectedBusinessId}
              onBusinessChange={handleBusinessChange}
              titleText="اختر النشاط التجاري"
              descriptionText="اختر النشاط التجاري لعرض تحليلات المعلمات"
              icon="analytics"
            />
          </CardContent>
        </Card>

        {loadingParams ? (
          <div className="flex justify-center py-16">
            <LoadingSpinner size="large" />
          </div>
        ) : !hasParameters ? (
          <NoParametersWarning 
            businessId={selectedBusinessId}
            redirectPath="/dashboard"
          />
        ) : (
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="break-even">تحليل نقطة التعادل</TabsTrigger>
              <TabsTrigger value="cost">تحليل التكاليف</TabsTrigger>
              <TabsTrigger value="roi">تحليل العائد على الاستثمار</TabsTrigger>
            </TabsList>
            
            <TabsContent value="break-even">
              <BreakEvenAnalysisTab businessParams={businessParams as BusinessParameters} />
            </TabsContent>
            
            <TabsContent value="cost">
              <CostAnalysisTab businessParams={businessParams as BusinessParameters} />
            </TabsContent>
            
            <TabsContent value="roi">
              <ROIAnalysisTab businessParams={businessParams as BusinessParameters} />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </ParametersProvider>
  );
};

export default ParameterAnalytics;
