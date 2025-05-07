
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
    {
      name: 'أعلى القمع (TOFU)',
      value: tofuPercentage,
      color: '#29e45c',
      key: 'tofu'
    },
    {
      name: 'منتصف القمع (MOFU)',
      value: mofuPercentage,
      color: '#03062f',
      key: 'mofu'
    },
    {
      name: 'أسفل القمع (BOFU)',
      value: bofuPercentage,
      color: '#ffde59',
      key: 'bofu'
    }
  ];

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center gap-2">
          <PieChart className="h-5 w-5 text-primary" />
          <CardTitle>توزيع ميزانية القمع التسويقي</CardTitle>
        </div>
        <CardDescription>
          توزيع ميزانية التسويق على مراحل القمع التسويقي
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="w-full md:w-1/2">
            <FunnelPieChart 
              data={data}
              showTooltip
              showLegend
              className="mx-auto"
              chartSize={220}
            />
          </div>
          <div className="w-full md:w-1/2">
            {!readOnly && onFunnelPercentageChange && (
              <FunnelSliders
                tofuPercentage={tofuPercentage}
                mofuPercentage={mofuPercentage}
                bofuPercentage={bofuPercentage}
                onFunnelPercentageChange={onFunnelPercentageChange}
                hasError={hasError}
              />
            )}
            {readOnly && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">أعلى القمع (TOFU)</span>
                  <span className="text-sm font-semibold">{tofuPercentage}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">منتصف القمع (MOFU)</span>
                  <span className="text-sm font-semibold">{mofuPercentage}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">أسفل القمع (BOFU)</span>
                  <span className="text-sm font-semibold">{bofuPercentage}%</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
