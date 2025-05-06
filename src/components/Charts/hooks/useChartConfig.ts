
import { useState, useMemo } from 'react';
import { colorSchemes, getColorByIndex } from '../config/chartColors';

export type ChartPeriod = 'monthly' | 'quarterly' | 'yearly';

interface UseChartConfigProps {
  defaultPeriod?: ChartPeriod;
  colorScheme?: keyof typeof colorSchemes;
}

export const useChartConfig = ({ 
  defaultPeriod = 'monthly',
  colorScheme = 'funnel'
}: UseChartConfigProps = {}) => {
  const [period, setPeriod] = useState<ChartPeriod>(defaultPeriod);
  
  const colors = useMemo(() => colorSchemes[colorScheme], [colorScheme]);
  
  const handlePeriodChange = (newPeriod: ChartPeriod) => {
    setPeriod(newPeriod);
  };
  
  return {
    period,
    colors,
    handlePeriodChange,
    getColorByIndex: (index: number) => getColorByIndex(index, colorScheme)
  };
};
