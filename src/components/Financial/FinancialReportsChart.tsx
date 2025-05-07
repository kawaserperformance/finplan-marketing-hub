
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BarChart as BarChartIcon, LineChart as LineChartIcon, PieChart as PieChartIcon, Info } from 'lucide-react';
import { 
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, RadarChart, Radar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer
} from 'recharts';
import { Tooltip as UITooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useCurrency } from '@/contexts/CurrencyContext';

interface FinancialReportsChartProps {
  title: string;
  description?: string;
  data: any[];
  type: 'area' | 'bar' | 'line' | 'pie' | 'radar';
  colors?: string[];
  dataKeys: string[];
  allowPeriodToggle?: boolean;
  yAxisLabel?: string;
  tooltipSuffix?: string;
  legendLabels?: Record<string, string>;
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
  tooltipSuffix = '',
  legendLabels = {}
}) => {
  const [period, setPeriod] = useState<'monthly' | 'quarterly'>('monthly');
  const { formatCurrency } = useCurrency();

  const getChartIcon = () => {
    switch (type) {
      case 'bar': return <BarChartIcon className="h-5 w-5 text-primary" />;
      case 'pie': return <PieChartIcon className="h-5 w-5 text-primary" />;
      case 'radar': return <BarChartIcon className="h-5 w-5 text-primary" />;
      default: return <LineChartIcon className="h-5 w-5 text-primary" />;
    }
  };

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
              <Legend formatter={(value) => legendLabels[value] || value} />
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
              <Legend formatter={(value) => legendLabels[value] || value} />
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
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey={dataKeys[0]}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => tooltipSuffix ? `${value}${tooltipSuffix}` : formatCurrency(value)}
                contentStyle={{ direction: 'rtl', fontSize: '12px' }}
              />
              <Legend formatter={(value) => legendLabels[value] || value} />
            </PieChart>
          </ResponsiveContainer>
        );
      case 'radar':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid />
              <PolarAngleAxis dataKey="name" />
              <PolarRadiusAxis angle={30} domain={[0, 10]} />
              {dataKeys.map((key, index) => (
                <Radar
                  key={key}
                  name={legendLabels[key] || key}
                  dataKey={key}
                  stroke={colors[index % colors.length]}
                  fill={colors[index % colors.length]}
                  fillOpacity={0.2}
                />
              ))}
              <Legend formatter={(value) => legendLabels[value] || value} />
              <Tooltip
                formatter={(value: number) => tooltipSuffix ? `${value}${tooltipSuffix}` : formatCurrency(value)}
                contentStyle={{ direction: 'rtl', fontSize: '12px' }}
              />
            </RadarChart>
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
              <Legend formatter={(value) => legendLabels[value] || value} />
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
            {getChartIcon()}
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
