
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useBreakEven } from '@/contexts/BreakEvenContext';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { BreakEvenHeader } from '@/components/BreakEvenAnalysis/BreakEvenHeader';
import { BreakEvenChartSection } from '@/components/BreakEvenAnalysis/BreakEvenChartSection';
import { BreakEvenCalculator } from '@/components/BreakEvenAnalysis/BreakEvenCalculator';
import { BreakEvenStats } from '@/components/BreakEvenAnalysis/BreakEvenStats';
import { BreakEvenSensitivityAnalysis } from '@/components/BreakEvenAnalysis/BreakEvenSensitivityAnalysis';
import { NoBusinessWarning } from '@/components/BreakEvenAnalysis/NoBusinessWarning';

const BreakEvenAnalysisContent = () => {
  const { loading, businesses } = useBreakEven();
  const [activeTab, setActiveTab] = useState('chart');

  if (loading) {
    return (
      <div className="w-full h-full min-h-[400px] flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (businesses.length === 0) {
    return <NoBusinessWarning />;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <BreakEvenHeader />

      <Card>
        <CardContent className="pt-6">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="w-full mb-6 grid grid-cols-3">
              <TabsTrigger value="chart">الرسم البياني</TabsTrigger>
              <TabsTrigger value="calculator">الحاسبة</TabsTrigger>
              <TabsTrigger value="analysis">تحليل الحساسية</TabsTrigger>
            </TabsList>

            <TabsContent value="chart" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <BreakEvenStats />
              </div>
              <BreakEvenChartSection />
            </TabsContent>

            <TabsContent value="calculator" className="space-y-6">
              <BreakEvenCalculator />
            </TabsContent>

            <TabsContent value="analysis" className="space-y-6">
              <BreakEvenSensitivityAnalysis />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default BreakEvenAnalysisContent;
