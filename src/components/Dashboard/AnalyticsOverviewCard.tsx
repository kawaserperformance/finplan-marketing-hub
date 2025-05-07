
import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart } from "lucide-react";
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend, BarChart as RechartsBarChart, Bar
} from 'recharts';
import { useCurrency } from '@/contexts/CurrencyContext';

// بيانات اختيارية لعرض المخططات
interface AnalyticsOverviewData {
  month?: string;
  إيرادات?: number;
  مصروفات?: number;
  أرباح?: number;
  name?: string;
  value?: number;
}

interface AnalyticsOverviewCardProps {
  title: string;
  description?: string;
  data: AnalyticsOverviewData[];
  chartType?: 'area' | 'bar' | 'pie' | 'line';
}

const COLORS = ['#29e45c', '#f97316', '#0ea5e9', '#6366f1', '#d946ef', '#f43f5e'];

const AnalyticsOverviewCard: React.FC<AnalyticsOverviewCardProps> = ({ 
  title, 
  description, 
  data,
  chartType = 'area'
}) => {
  const { currency, currencySymbol, formatCurrency } = useCurrency();

  // استخدام useMemo لحساب إجمالي الإيرادات والمصروفات والأرباح لتجنب إعادة الحساب عند إعادة الرندر
  const { totalRevenue, totalExpenses, totalProfit } = useMemo(() => {
    if (!data || data.length === 0 || !data[0].إيرادات) {
      return { totalRevenue: 0, totalExpenses: 0, totalProfit: 0 };
    }
    
    return {
      totalRevenue: data.reduce((sum, item) => sum + (item.إيرادات || 0), 0),
      totalExpenses: data.reduce((sum, item) => sum + (item.مصروفات || 0), 0),
      totalProfit: data.reduce((sum, item) => sum + (item.أرباح || 0), 0)
    };
  }, [data]);

  const renderChart = () => {
    switch (chartType) {
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend layout="horizontal" verticalAlign="bottom" align="center" />
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        );
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <RechartsBarChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} />
              <YAxis 
                width={45}
                tick={{ fontSize: 10 }}
                tickFormatter={(value) => value >= 1000 ? `${Math.floor(value/1000)}K` : value}
              />
              <Tooltip 
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{ direction: 'rtl', fontSize: '12px' }}
              />
              <Bar dataKey="إيرادات" fill="#29e45c" />
              <Bar dataKey="مصروفات" fill="#f97316" />
              <Bar dataKey="أرباح" fill="#0ea5e9" />
            </RechartsBarChart>
          </ResponsiveContainer>
        );
      case 'area':
      default:
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 10 }}
                interval="preserveStartEnd" 
              />
              <YAxis 
                width={45}
                tick={{ fontSize: 10 }}
                tickFormatter={(value) => value >= 1000 ? `${Math.floor(value/1000)}K` : value}
              />
              <Tooltip 
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{ direction: 'rtl', fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="إيرادات" stroke="#29e45c" fill="#29e45c" fillOpacity={0.2} />
              <Area type="monotone" dataKey="مصروفات" stroke="#f97316" fill="#f97316" fillOpacity={0.2} />
              <Area type="monotone" dataKey="أرباح" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.2} />
            </AreaChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        {title && (
          <div className="flex items-center space-x-2 space-x-reverse">
            <BarChart className="h-5 w-5 text-primary" />
            <CardTitle>{title}</CardTitle>
          </div>
        )}
        {description && <p className="text-muted-foreground text-sm">{description}</p>}
      </CardHeader>
      <CardContent className="pt-2">
        {chartType !== 'pie' && data[0]?.إيرادات && (
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div className="space-y-1 w-full sm:w-auto">
              <p className="text-sm font-medium">الإيرادات الإجمالية</p>
              <p className="text-xl md:text-2xl font-bold">{formatCurrency(totalRevenue)}</p>
            </div>
            <div className="space-y-1 w-full sm:w-auto">
              <p className="text-sm font-medium">صافي الربح</p>
              <p className={`text-xl md:text-2xl font-bold ${totalProfit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(totalProfit)}
              </p>
            </div>
          </div>
        )}
        
        <div className="h-48 sm:h-60 w-full mt-2">
          {renderChart()}
        </div>
      </CardContent>
    </Card>
  );
};

export default AnalyticsOverviewCard;
