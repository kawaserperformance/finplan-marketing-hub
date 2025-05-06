
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Legend, 
  ResponsiveContainer, 
  Tooltip 
} from 'recharts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { TrendingUp, BarChart3 } from "lucide-react";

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
    
    setChartData(newData);
  }, [period, allowPeriodToggle]);
  
  const renderChart = () => {
    switch (type) {
      case 'line':
        return (
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {dataKeys.map((key, index) => (
              <Line 
                key={key} 
                type="monotone" 
                dataKey={key} 
                stroke={colors[index % colors.length]} 
                name={translateKey(key)} 
              />
            ))}
          </LineChart>
        );
        
      case 'area':
        return (
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {dataKeys.map((key, index) => (
              <Area 
                key={key} 
                type="monotone" 
                dataKey={key} 
                stackId="1"
                fill={colors[index % colors.length]} 
                stroke={colors[index % colors.length]} 
                name={translateKey(key)}
              />
            ))}
          </AreaChart>
        );
        
      default:
        return (
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {dataKeys.map((key, index) => (
              <Bar 
                key={key} 
                dataKey={key} 
                fill={colors[index % colors.length]} 
                name={translateKey(key)}
              />
            ))}
          </BarChart>
        );
    }
  };
  
  // ترجمة أسماء المفاتيح للعربية
  const translateKey = (key: string): string => {
    const translations: { [key: string]: string } = {
      income: 'الإيرادات',
      expenses: 'المصروفات',
      profit: 'الربح',
      value: 'القيمة',
      marketSize: 'حجم السوق',
      yourShare: 'حصتك السوقية'
    };
    
    return translations[key] || key;
  };
  
  // تنسيق العملة
  const formatCurrency = (value: number): string => {
    return `${value.toLocaleString()} ريال`;
  };
  
  // مكون مخصص للتلميح
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border/50 rounded-md p-2 shadow-md text-right">
          <p className="font-bold text-foreground">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {`${entry.name}: ${formatCurrency(entry.value)}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {type === 'bar' ? (
              <BarChart3 className="h-5 w-5 text-primary" />
            ) : (
              <TrendingUp className="h-5 w-5 text-primary" />
            )}
            <CardTitle>{title}</CardTitle>
          </div>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        
        {allowPeriodToggle && (
          <div className="flex items-center space-x-2 space-x-reverse">
            <Label htmlFor="dataPeriod" className="ml-2">الفترة الزمنية:</Label>
            <Select
              value={period}
              onValueChange={(value) => setPeriod(value as any)}
            >
              <SelectTrigger id="dataPeriod" className="w-32">
                <SelectValue placeholder="اختر الفترة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">شهري</SelectItem>
                <SelectItem value="quarterly">ربع سنوي</SelectItem>
                <SelectItem value="yearly">سنوي</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </CardHeader>
      
      <CardContent>
        <div className="h-[300px]">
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
