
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
import { ArrowDown, Calculator, LineChart, TrendingUp } from 'lucide-react';
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';

const BreakEvenAnalysisContent = () => {
  const { 
    loading, 
    businesses, 
    breakEvenPoint, 
    breakEvenRevenue, 
    breakEvenData 
  } = useBreakEven();
  const { format: formatCurrency } = useCurrencyFormat();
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
              <TabsTrigger value="chart" className="flex items-center gap-1">
                <LineChart className="h-4 w-4" />
                <span className="hidden md:inline">الرسم البياني</span>
                <span className="inline md:hidden">البياني</span>
              </TabsTrigger>
              <TabsTrigger value="calculator" className="flex items-center gap-1">
                <Calculator className="h-4 w-4" />
                <span>الحاسبة</span>
              </TabsTrigger>
              <TabsTrigger value="analysis" className="flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                <span className="hidden md:inline">تحليل الحساسية</span>
                <span className="inline md:hidden">الحساسية</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="chart" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <BreakEvenStats 
                  breakEvenPoint={breakEvenPoint}
                  breakEvenRevenue={breakEvenRevenue}
                  breakEvenData={breakEvenData}
                  formatCurrency={formatCurrency}
                />
              </div>
              <BreakEvenChartSection 
                breakEvenPoint={breakEvenPoint}
                breakEvenRevenue={breakEvenRevenue}
                breakEvenData={breakEvenData}
                formatCurrency={formatCurrency}
              />
            </TabsContent>

            <TabsContent value="calculator" className="space-y-6">
              <BreakEvenCalculator />
            </TabsContent>

            <TabsContent value="analysis" className="space-y-6">
              <BreakEvenSensitivityAnalysis 
                breakEvenPoint={breakEvenPoint}
                breakEvenRevenue={breakEvenRevenue}
                breakEvenData={breakEvenData}
                formatCurrency={formatCurrency}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default BreakEvenAnalysisContent;
