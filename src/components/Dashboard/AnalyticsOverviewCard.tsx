
import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart } from "lucide-react";
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts';

interface AnalyticsOverviewData {
  month: string;
  إيرادات: number;
  مصروفات: number;
  أرباح: number;
}

interface AnalyticsOverviewCardProps {
  title: string;
  description?: string;
  data: AnalyticsOverviewData[];
}

const AnalyticsOverviewCard: React.FC<AnalyticsOverviewCardProps> = ({ 
  title, 
  description, 
  data 
}) => {
  // استخدام useMemo لحساب إجمالي الإيرادات والمصروفات والأرباح لتجنب إعادة الحساب عند إعادة الرندر
  const { totalRevenue, totalExpenses, totalProfit } = useMemo(() => {
    return {
      totalRevenue: data.reduce((sum, item) => sum + item.إيرادات, 0),
      totalExpenses: data.reduce((sum, item) => sum + item.مصروفات, 0),
      totalProfit: data.reduce((sum, item) => sum + item.أرباح, 0)
    };
  }, [data]);

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center space-x-2 space-x-reverse">
          <BarChart className="h-5 w-5 text-primary" />
          <CardTitle>{title}</CardTitle>
        </div>
        {description && <p className="text-muted-foreground text-sm">{description}</p>}
      </CardHeader>
      <CardContent className="pt-2">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <div className="space-y-1 w-full sm:w-auto">
            <p className="text-sm font-medium">الإيرادات الإجمالية</p>
            <p className="text-xl md:text-2xl font-bold">{totalRevenue.toLocaleString()} ريال</p>
          </div>
          <div className="space-y-1 w-full sm:w-auto">
            <p className="text-sm font-medium">صافي الربح</p>
            <p className={`text-xl md:text-2xl font-bold ${totalProfit > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {totalProfit.toLocaleString()} ريال
            </p>
          </div>
        </div>
        
        {/* ارتفاع الرسم البياني تكيفي حسب حجم الشاشة */}
        <div className="h-48 sm:h-60 w-full mt-2">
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
                formatter={(value) => `${value.toLocaleString()} ريال`} 
                contentStyle={{ direction: 'rtl', fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="إيرادات" stroke="#29e45c" fill="#29e45c" fillOpacity={0.2} />
              <Area type="monotone" dataKey="مصروفات" stroke="#f97316" fill="#f97316" fillOpacity={0.2} />
              <Area type="monotone" dataKey="أرباح" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default AnalyticsOverviewCard;
