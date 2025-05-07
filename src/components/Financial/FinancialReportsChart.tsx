
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import LineChartComponent from './Charts/ChartTypes/LineChartComponent';
import BarChartComponent from './Charts/ChartTypes/BarChartComponent';
import AreaChartComponent from './Charts/ChartTypes/AreaChartComponent';
import { PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { translateKey } from './Charts/chartUtils';
import ChartHeader from './Charts/ChartHeader';
import ChartPeriodSelector from './Charts/ChartPeriodSelector';
import { useIsMobile } from '@/hooks/use-mobile';

// Update the ReportPeriod type to match ChartPeriodSelector expectations
export type ReportPeriod = 'monthly' | 'quarterly' | 'yearly'; // Removed 'daily' and 'weekly'
export type ChartType = 'line' | 'bar' | 'area' | 'pie' | 'radar';

export interface FinancialReportsChartProps {
  title: string;
  description?: string;
  data: any[];
  dataKeys: string[];
  colors: string[];
  type?: ChartType;
  yAxisLabel?: string;
  allowPeriodToggle?: boolean;
  height?: number | string;
  className?: string;
  legendLabels?: Record<string, string>;
}

export const FinancialReportsChart = ({
  title,
  description,
  data,
  dataKeys,
  colors,
  type = 'line',
  yAxisLabel = '',
  allowPeriodToggle = true,
  height = 350,
  className = '',
  legendLabels = {}
}: FinancialReportsChartProps) => {
  const [period, setPeriod] = useState<ReportPeriod>('monthly');
  const isMobile = useIsMobile();

  const RADIAN = Math.PI / 180;
  const renderCustomizedPieLabel = (props: any) => {
    const { cx, cy, midAngle, innerRadius, outerRadius, percent, index, name, value } = props;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    if (isMobile) return null;
    
    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const renderChartComponent = () => {
    switch (type) {
      case 'line':
        return (
          <LineChartComponent
            data={data}
            dataKeys={dataKeys}
            colors={colors}
            yAxisLabel={yAxisLabel}
          />
        );
      case 'bar':
        return (
          <BarChartComponent
            data={data}
            dataKeys={dataKeys}
            colors={colors}
            yAxisLabel={yAxisLabel}
            isAnimating={true}
          />
        );
      case 'area':
        return (
          <AreaChartComponent
            data={data}
            dataKeys={dataKeys}
            colors={colors}
            yAxisLabel={yAxisLabel}
            isAnimating={true}
          />
        );
      case 'pie':
        // تكييف البيانات للرسم البياني الدائري
        const pieData = data.map((item) => ({
          name: item.name,
          value: item.value || Object.values(item)[1]
        }));
        
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={!isMobile}
                label={renderCustomizedPieLabel}
                outerRadius={isMobile ? 80 : 120}
                innerRadius={isMobile ? 40 : 60}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => [`${value.toLocaleString()}`, '']}
                labelFormatter={(name) => translateKey(name)}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(value) => <span style={{ fontSize: '0.75rem' }}>{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        );
      case 'radar':
        // تكييف البيانات للرسم البياني الراداري
        let radarData = [];
        
        if (data.length > 0) {
          const categories = Object.keys(data[0]).filter(key => key !== 'name');
          radarData = data.map(item => ({
            category: item.name,
            ...item
          }));
        }
        
        return (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid strokeDasharray="3 3" />
              <PolarAngleAxis dataKey="name" tick={{ fontSize: isMobile ? 10 : 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 'auto']} />
              {dataKeys.map((key, index) => (
                <Radar
                  key={key}
                  name={legendLabels[key] || translateKey(key)}
                  dataKey={key}
                  stroke={colors[index % colors.length]}
                  fill={colors[index % colors.length]}
                  fillOpacity={0.3}
                />
              ))}
              <Tooltip />
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(value) => <span style={{ fontSize: '0.75rem' }}>{value}</span>}
              />
            </RadarChart>
          </ResponsiveContainer>
        );
      default:
        return null;
    }
  };

  return (
    <Card className={`overflow-hidden ${className}`}>
      <CardHeader className="pb-3">
        <ChartHeader title={title} type={type as any} />
        {description && <CardDescription>{description}</CardDescription>}
        {allowPeriodToggle && (
          <div className="mt-2">
            <ChartPeriodSelector period={period} onPeriodChange={setPeriod} />
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div style={{ height: height }}>
          {renderChartComponent()}
        </div>
      </CardContent>
    </Card>
  );
};

export default FinancialReportsChart;
