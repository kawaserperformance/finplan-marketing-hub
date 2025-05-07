
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BarChart as BarChartIcon, LineChart as LineChartIcon, Info } from 'lucide-react';
import { 
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from 'recharts';
import { Tooltip as UITooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useCurrency } from '@/contexts/CurrencyContext';

interface FinancialReportsChartProps {
  title: string;
  description?: string;
  data: any[];
  type: 'area' | 'bar' | 'line';
  colors?: string[];
  dataKeys: string[];
  allowPeriodToggle?: boolean;
  yAxisLabel?: string;
  tooltipSuffix?: string;
}

export const FinancialReportsChart: React.FC<FinancialReportsChartProps> = ({
  title,
  description,
  data,
  type = 'line',
  colors = ['#29e45c', '#f97316', '#0ea5e9', '#6366f1'],
  dataKeys,
  allowPeriodToggle = true,
  yAxisLabel,
  tooltipSuffix = ''
}) => {
  const [period, setPeriod] = useState<'monthly' | 'quarterly'>('monthly');
  const { formatCurrency } = useCurrency();

  const ChartIcon = type === 'bar' ? BarChartIcon : LineChartIcon;

  const renderChart = () => {
    switch (type) {
      case 'area':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="name" />
              <YAxis 
                tickFormatter={(value) => value >= 1000 ? `${Math.floor(value/1000)}K` : value}
                label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'insideLeft' } : undefined}
              />
              <Tooltip 
                formatter={(value: number) => tooltipSuffix ? `${value}${tooltipSuffix}` : formatCurrency(value)}
                contentStyle={{ direction: 'rtl', fontSize: '12px' }}
              />
              <Legend />
              {dataKeys.map((key, index) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={colors[index % colors.length]}
                  fill={colors[index % colors.length]}
                  fillOpacity={0.2}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        );
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="name" />
              <YAxis 
                tickFormatter={(value) => value >= 1000 ? `${Math.floor(value/1000)}K` : value}
                label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'insideLeft' } : undefined}
              />
              <Tooltip 
                formatter={(value: number) => tooltipSuffix ? `${value}${tooltipSuffix}` : formatCurrency(value)}
                contentStyle={{ direction: 'rtl', fontSize: '12px' }}
              />
              <Legend />
              {dataKeys.map((key, index) => (
                <Bar
                  key={key}
                  dataKey={key}
                  fill={colors[index % colors.length]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        );
      case 'line':
      default:
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="name" />
              <YAxis 
                tickFormatter={(value) => value >= 1000 ? `${Math.floor(value/1000)}K` : value}
                label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'insideLeft' } : undefined}
              />
              <Tooltip 
                formatter={(value: number) => tooltipSuffix ? `${value}${tooltipSuffix}` : formatCurrency(value)}
                contentStyle={{ direction: 'rtl', fontSize: '12px' }}
              />
              <Legend />
              {dataKeys.map((key, index) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={colors[index % colors.length]}
                  activeDot={{ r: 8 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <Card className="mt-6">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <ChartIcon className="h-5 w-5 text-primary" />
            <CardTitle>{title}</CardTitle>
            {description && (
              <TooltipProvider>
                <UITooltip>
                  <TooltipTrigger asChild>
                    <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    {description}
                  </TooltipContent>
                </UITooltip>
              </TooltipProvider>
            )}
          </div>
          {allowPeriodToggle && (
            <div className="flex items-center bg-muted/20 rounded-lg p-1 text-xs">
              <button
                onClick={() => setPeriod('monthly')}
                className={`px-3 py-1 rounded-md ${period === 'monthly' ? 'bg-primary text-white' : 'hover:bg-muted/50'}`}
              >
                شهري
              </button>
              <button
                onClick={() => setPeriod('quarterly')}
                className={`px-3 py-1 rounded-md ${period === 'quarterly' ? 'bg-primary text-white' : 'hover:bg-muted/50'}`}
              >
                ربع سنوي
              </button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        {renderChart()}
      </CardContent>
    </Card>
  );
};
