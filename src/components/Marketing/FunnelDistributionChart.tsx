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
  const data = [{
    name: 'أعلى القمع (TOFU)',
    value: tofuPercentage,
    color: '#29e45c',
    key: 'tofu'
  }, {
    name: 'منتصف القمع (MOFU)',
    value: mofuPercentage,
    color: '#03062f',
    key: 'mofu'
  }, {
    name: 'أسفل القمع (BOFU)',
    value: bofuPercentage,
    color: '#ffde59',
    key: 'bofu'
  }];
  return;
};