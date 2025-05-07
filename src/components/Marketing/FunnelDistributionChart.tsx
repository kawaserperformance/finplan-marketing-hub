
import React from 'react';
import { FunnelPieChart } from '@/components/Charts/FunnelPieChart';
import FunnelSliders from './MarketingCharts/FunnelSliders';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { PieChart } from 'lucide-react';

interface FunnelDistributionChartProps {
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
  onFunnelPercentageChange?: (stage: string, value: number) => void;
  readOnly?: boolean;
  hasError?: boolean;
}

export const FunnelDistributionChart = ({
  tofuPercentage,
  mofuPercentage,
  bofuPercentage,
  onFunnelPercentageChange,
  readOnly = false,
  hasError = false
}: FunnelDistributionChartProps) => {
  const data = [
    { name: 'أعلى القمع (TOFU)', value: tofuPercentage, color: '#29e45c', key: 'tofu' },
    { name: 'منتصف القمع (MOFU)', value: mofuPercentage, color: '#03062f', key: 'mofu' },
    { name: 'أسفل القمع (BOFU)', value: bofuPercentage, color: '#ffde59', key: 'bofu' }
  ];

  return (
    <Card className="overflow-hidden border border-border shadow-sm hover:shadow-md transition-all h-full">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center space-x-2 space-x-reverse">
          <PieChart className="h-5 w-5 text-primary" />
          <CardTitle>توزيع ميزانية القمع التسويقي</CardTitle>
        </div>
        <CardDescription>
          إدارة توزيع الميزانية التسويقية على مراحل القمع المختلفة
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <div className="h-[320px] w-full">
          <FunnelPieChart
            data={data}
            hasError={hasError}
            footer={!readOnly && onFunnelPercentageChange && (
              <div className="mt-6">
                <FunnelSliders
                  tofuPercentage={tofuPercentage}
                  mofuPercentage={mofuPercentage}
                  bofuPercentage={bofuPercentage}
                  onFunnelPercentageChange={onFunnelPercentageChange}
                />
              </div>
            )}
          />
        </div>
      </CardContent>
    </Card>
  );
};
