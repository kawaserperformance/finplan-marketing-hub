
import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { ResponsiveContainer } from 'recharts';
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { exportChartAsImage } from "@/utils/chartExport";
import { toast } from "sonner";

// Import the chart components
import BarChartComponent from './Charts/ChartTypes/BarChartComponent';
import LineChartComponent from './Charts/ChartTypes/LineChartComponent';
import AreaChartComponent from './Charts/ChartTypes/AreaChartComponent';
import ChartHeader from './Charts/ChartHeader';

interface DataPoint {
  name: string;
  income?: number;
  expenses?: number;
  profit?: number;
  value?: number;
  [key: string]: any;
}

interface FinancialReportsChartProps {
  title: string;
  description?: string;
  data: DataPoint[];
  type?: 'bar' | 'line' | 'area';
  dataKeys: string[];
  colors?: string[];
  yAxisLabel?: string;
  allowPeriodToggle?: boolean;
}

const FinancialReportsChart = ({
  title,
  description,
  data,
  type = 'bar',
  dataKeys,
  colors = ['#29e45c', '#03062f', '#ffde59', '#3e3f5f'],
  yAxisLabel = 'القيمة (ريال)',
  allowPeriodToggle = true
}: FinancialReportsChartProps) => {
  const [chartData, setChartData] = useState<DataPoint[]>(data);
  const [period, setPeriod] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [isAnimating, setIsAnimating] = useState<boolean>(true);
  const chartRef = useRef<HTMLDivElement>(null);
  const chartId = `chart-${title.replace(/\s+/g, '-').toLowerCase()}`;
  
  // محاكاة تغيير البيانات عند تغيير الفترة الزمنية
  useEffect(() => {
    if (!allowPeriodToggle) return;
    
    // هنا في التطبيق الفعلي، سنقوم بجلب البيانات حسب الفترة المحددة
    // حالياً نقوم بإنشاء بيانات وهمية مختلفة لكل فترة
    
    let newData: DataPoint[] = [];
    
    if (period === 'monthly') {
      newData = [
        { name: 'يناير', income: 3500, expenses: 2100, profit: 1400 },
        { name: 'فبراير', income: 4200, expenses: 2400, profit: 1800 },
        { name: 'مارس', income: 3800, expenses: 2300, profit: 1500 },
        { name: 'أبريل', income: 4500, expenses: 2600, profit: 1900 },
        { name: 'مايو', income: 5100, expenses: 2800, profit: 2300 },
        { name: 'يونيو', income: 5500, expenses: 3000, profit: 2500 },
      ];
    } else if (period === 'quarterly') {
      newData = [
        { name: 'الربع الأول', income: 11500, expenses: 6800, profit: 4700 },
        { name: 'الربع الثاني', income: 15100, expenses: 8400, profit: 6700 },
        { name: 'الربع الثالث', income: 14200, expenses: 7900, profit: 6300 },
        { name: 'الربع الرابع', income: 16800, expenses: 9200, profit: 7600 },
      ];
    } else {
      newData = [
        { name: '2022', income: 42000, expenses: 24500, profit: 17500 },
        { name: '2023', income: 57600, expenses: 32300, profit: 25300 },
        { name: '2024', income: 68400, expenses: 38100, profit: 30300 },
        { name: '2025', income: 76500, expenses: 42200, profit: 34300 },
      ];
    }
    
    // تطبيق التغييرات مع تأثير الانتقال
    setIsAnimating(true);
    setChartData(newData);
    
    // إعادة تعيين حالة الرسوم المتحركة بعد فترة
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [period, allowPeriodToggle]);

  const handleExportChart = () => {
    exportChartAsImage(chartId, `${title}-${period}`);
    toast.success('تم تصدير الرسم البياني بنجاح');
  };
  
  const renderChart = () => {
    switch (type) {
      case 'line':
        return (
          <LineChartComponent
            data={chartData}
            dataKeys={dataKeys}
            colors={colors}
            yAxisLabel={yAxisLabel}
            isAnimating={isAnimating}
          />
        );
        
      case 'area':
        return (
          <AreaChartComponent
            data={chartData}
            dataKeys={dataKeys}
            colors={colors}
            yAxisLabel={yAxisLabel}
            isAnimating={isAnimating}
          />
        );
        
      default:
        return (
          <BarChartComponent
            data={chartData}
            dataKeys={dataKeys}
            colors={colors}
            yAxisLabel={yAxisLabel}
            isAnimating={isAnimating}
          />
        );
    }
  };
  
  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-start">
        <ChartHeader
          title={title}
          description={description}
          type={type}
          allowPeriodToggle={allowPeriodToggle}
          period={period}
          onPeriodChange={setPeriod}
        />
        <Button 
          variant="outline" 
          size="sm" 
          className="text-xs flex items-center gap-1"
          onClick={handleExportChart}
        >
          <Download className="h-3.5 w-3.5" />
          تصدير
        </Button>
      </CardHeader>
      
      <CardContent>
        <div className="h-[300px]" id={chartId} ref={chartRef}>
          <ChartContainer
            config={{
              income: { theme: { light: "#29e45c", dark: "#29e45c" } },
              expenses: { theme: { light: "#f97316", dark: "#f97316" } },
              profit: { theme: { light: "#0ea5e9", dark: "#0ea5e9" } }
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              {renderChart()}
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default FinancialReportsChart;
