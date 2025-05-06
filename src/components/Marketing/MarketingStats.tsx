
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, TrendingUp, Percent, Target } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  className?: string;
}

const StatCard = ({ title, value, description, icon, trend, trendValue, className }: StatCardProps) => {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <h3 className="text-2xl font-bold mt-1">{value}</h3>
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
            
            {trend && (
              <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${
                trend === 'up' ? 'text-green-500' : 
                trend === 'down' ? 'text-red-500' : 'text-muted-foreground'
              }`}>
                {trend === 'up' && <TrendingUp className="h-3 w-3" />}
                {trend === 'down' && <TrendingUp className="h-3 w-3 rotate-180" />}
                <span>{trendValue}</span>
              </div>
            )}
          </div>
          
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

interface MarketingStatsProps {
  totalBudget: number;
  costsTotal: number;
  adCostPercentage: number;
  expectedRevenue: number;
}

const MarketingStats = ({ totalBudget, costsTotal, adCostPercentage, expectedRevenue }: MarketingStatsProps) => {
  // حساب النسبة المئوية للميزانية المستخدمة
  const budgetUsagePercent = totalBudget > 0 ? Math.round((costsTotal / totalBudget) * 100) : 0;
  
  // تحديد اتجاه النسبة (إيجابي أو سلبي)
  const budgetTrend = budgetUsagePercent <= 85 ? 'up' : budgetUsagePercent <= 100 ? 'neutral' : 'down';
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-fade-in">
      <StatCard 
        title="الميزانية الشهرية"
        value={`${totalBudget.toLocaleString()} ريال`}
        description="إجمالي ميزانية التسويق المخصصة"
        icon={<BarChart3 className="h-6 w-6 text-primary" />}
      />
      
      <StatCard 
        title="التكاليف التسويقية"
        value={`${costsTotal.toLocaleString()} ريال`}
        description={`${budgetUsagePercent}% من الميزانية المخصصة`}
        icon={<Percent className="h-6 w-6 text-primary" />}
        trend={budgetTrend}
        trendValue={budgetTrend === 'up' ? 'أقل من المخطط' : budgetTrend === 'down' ? 'تجاوز الميزانية' : 'ضمن الحدود'}
      />
      
      <StatCard 
        title="نسبة تكاليف الإعلان"
        value={`${adCostPercentage}%`}
        description="من إجمالي الإيرادات المتوقعة"
        icon={<Target className="h-6 w-6 text-primary" />}
      />
      
      <StatCard 
        title="الإيرادات المتوقعة"
        value={`${expectedRevenue.toLocaleString()} ريال`}
        description="بناءً على نسبة تكاليف الإعلان"
        icon={<TrendingUp className="h-6 w-6 text-primary" />}
        trend="up"
        trendValue="تقدير"
      />
    </div>
  );
};

export default MarketingStats;
