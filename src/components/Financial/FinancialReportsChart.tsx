
import React, { useState } from 'react';
import ChartHeader from './Charts/ChartHeader';
import { AreaChartComponent, LineChartComponent, BarChartComponent } from './Charts';
import { Card } from '@/components/ui/card';

interface FinancialReportsChartProps {
  title: string;
  description?: string;
  data: any[];
  type: 'line' | 'bar' | 'area' | 'pie' | 'radar';
  dataKeys: string[];
  colors: string[];
  yAxisLabel?: string;
  allowPeriodToggle?: boolean;
  legendLabels?: Record<string, string>;
}

const FinancialReportsChart = ({
  title,
  description,
  data,
  type,
  dataKeys,
  colors,
  yAxisLabel = '',
  allowPeriodToggle = true,
  legendLabels
}: FinancialReportsChartProps) => {
  const [period, setPeriod] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [isAnimating, setIsAnimating] = useState<boolean>(true);

  // إذا تم تقديم تسميات مخصصة للمفتاح، نستبدل النصوص في البيانات
  const processedData = data.map(item => {
    if (!legendLabels) return item;
    
    // نسخ العنصر لتجنب تعديل البيانات الأصلية
    const newItem = { ...item };
    
    // استبدال أسماء المفاتيح بالتسميات المخصصة
    Object.keys(legendLabels).forEach(key => {
      if (key in newItem) {
        newItem[`${key}__originalName`] = legendLabels[key]; // حفظ الاسم المعروض
      }
    });
    
    return newItem;
  });

  // توقف التحريك بعد ظهور الرسم لأول مرة
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, []);

  const renderChart = () => {
    switch (type) {
      case 'area':
        return (
          <AreaChartComponent
            data={processedData}
            dataKeys={dataKeys}
            colors={colors}
            yAxisLabel={yAxisLabel}
            isAnimating={isAnimating}
            type="area"
          />
        );
      case 'line':
        return (
          <LineChartComponent
            data={processedData}
            dataKeys={dataKeys}
            colors={colors}
            yAxisLabel={yAxisLabel}
            isAnimating={isAnimating}
          />
        );
      case 'bar':
        return (
          <BarChartComponent
            data={processedData}
            dataKeys={dataKeys}
            colors={colors}
            yAxisLabel={yAxisLabel}
            isAnimating={isAnimating}
          />
        );
      case 'radar':
        return (
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={processedData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="name" />
                <PolarRadiusAxis angle={30} domain={[0, 10]} />
                {dataKeys.map((key, index) => (
                  <Radar
                    key={key}
                    name={legendLabels?.[key] || key}
                    dataKey={key}
                    stroke={colors[index % colors.length]}
                    fill={colors[index % colors.length]}
                    fillOpacity={0.3}
                    isAnimationActive={isAnimating}
                    animationDuration={1500}
                  />
                ))}
                <Legend
                  formatter={(value, entry) => {
                    // استخدام التسميات المخصصة إذا وُجدت
                    const dataKey = entry.dataKey as string;
                    return legendLabels?.[dataKey] || value;
                  }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    padding: '8px',
                  }}
                  formatter={(value, name) => {
                    // استخدام التسميات المخصصة إذا وُجدت
                    const dataKey = name as string;
                    return [value, legendLabels?.[dataKey] || name];
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        );
      case 'pie':
        return (
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={processedData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey={dataKeys[0]}
                  nameKey="name"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  isAnimationActive={isAnimating}
                  animationDuration={1500}
                >
                  {processedData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={colors[index % colors.length]} 
                      stroke="#fff"
                      strokeWidth={2}
                      className="hover:opacity-80 transition-opacity"
                      style={{ filter: 'drop-shadow(0px 2px 2px rgba(0, 0, 0, 0.1))' }}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value}`, '']}
                />
                <Legend
                  layout="horizontal"
                  verticalAlign="bottom"
                  align="center"
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-full">
      {title && (
        <ChartHeader
          title={title}
          description={description}
          type={type === 'area' ? 'line' : type}
          allowPeriodToggle={allowPeriodToggle}
          period={period}
          onPeriodChange={setPeriod}
        />
      )}
      <div className="h-[300px] w-full">{renderChart()}</div>
    </div>
  );
};

export default FinancialReportsChart;

// إضافة مكونات Recharts اللازمة للمخططات الإضافية
import {
  PieChart, Pie, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  Legend, Tooltip, ResponsiveContainer
} from 'recharts';
