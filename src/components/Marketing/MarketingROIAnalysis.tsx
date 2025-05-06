
import React, { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Scan } from "lucide-react";

interface MarketingROIAnalysisProps {
  budget: number;
  adCostPercentage: number;
}

const MarketingROIAnalysis = ({ budget, adCostPercentage }: MarketingROIAnalysisProps) => {
  const monthlyBudget = budget;
  
  // حساب الإيرادات المتوقعة وتقدير الربح
  const expectedMonthlyRevenue = adCostPercentage > 0 ? (monthlyBudget * 100) / adCostPercentage : 0;
  const estimatedMonthlyProfit = expectedMonthlyRevenue * 0.2; // تقدير بنسبة 20% كهامش ربح
  const monthlyROI = monthlyBudget > 0 ? ((estimatedMonthlyProfit / monthlyBudget) - 1) * 100 : 0;
  
  // إنشاء بيانات الرسم البياني
  const chartData = useMemo(() => {
    const data = [];
    for (let month = 1; month <= 12; month++) {
      // افتراض نمو بسيط للإيرادات والأرباح مع مرور الوقت (5% شهريًا)
      const growthFactor = 1 + (0.05 * (month - 1));
      const monthlyBudgetAdjusted = monthlyBudget * growthFactor;
      const monthlyRevenueAdjusted = expectedMonthlyRevenue * growthFactor;
      const monthlyProfitAdjusted = estimatedMonthlyProfit * growthFactor;
      const roiAdjusted = monthlyBudgetAdjusted > 0 ? ((monthlyProfitAdjusted / monthlyBudgetAdjusted) - 1) * 100 : 0;
      
      data.push({
        month: `شهر ${month}`,
        budget: monthlyBudgetAdjusted,
        revenue: monthlyRevenueAdjusted,
        profit: monthlyProfitAdjusted,
        roi: roiAdjusted
      });
    }
    return data;
  }, [monthlyBudget, expectedMonthlyRevenue, estimatedMonthlyProfit]);
  
  // حساب إجمالي التوقعات السنوية
  const annualSummary = useMemo(() => {
    const totalBudget = chartData.reduce((sum, item) => sum + item.budget, 0);
    const totalRevenue = chartData.reduce((sum, item) => sum + item.revenue, 0);
    const totalProfit = chartData.reduce((sum, item) => sum + item.profit, 0);
    const annualROI = totalBudget > 0 ? ((totalProfit / totalBudget) - 1) * 100 : 0;
    
    return {
      totalBudget,
      totalRevenue,
      totalProfit,
      annualROI
    };
  }, [chartData]);

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <TrendingUp className="h-5 w-5 text-primary" />
          <CardTitle>تحليل العائد على الاستثمار التسويقي</CardTitle>
        </div>
        <CardDescription>
          توقعات العائد على الاستثمار لميزانية التسويق الخاصة بك على مدار 12 شهر
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-4 border rounded-lg bg-muted/20">
            <p className="text-sm text-muted-foreground">الميزانية الشهرية</p>
            <h3 className="text-2xl font-bold">{monthlyBudget.toLocaleString()} ريال</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {annualSummary.totalBudget.toLocaleString()} ريال سنويًا
            </p>
          </div>
          
          <div className="p-4 border rounded-lg bg-muted/20">
            <p className="text-sm text-muted-foreground">الإيرادات المتوقعة شهريًا</p>
            <h3 className="text-2xl font-bold">{expectedMonthlyRevenue.toLocaleString()} ريال</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {annualSummary.totalRevenue.toLocaleString()} ريال سنويًا
            </p>
          </div>
          
          <div className="p-4 border rounded-lg bg-muted/20">
            <p className="text-sm text-muted-foreground">الربح المتوقع شهريًا</p>
            <h3 className="text-2xl font-bold">{estimatedMonthlyProfit.toLocaleString()} ريال</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {annualSummary.totalProfit.toLocaleString()} ريال سنويًا
            </p>
          </div>
          
          <div className="p-4 border rounded-lg bg-muted/20">
            <p className="text-sm text-muted-foreground">العائد على الاستثمار شهريًا</p>
            <h3 className="text-2xl font-bold">
              <span className={monthlyROI > 100 ? 'text-green-600' : monthlyROI > 50 ? 'text-yellow-600' : 'text-red-600'}>
                {monthlyROI.toFixed(1)}%
              </span>
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {annualSummary.annualROI.toFixed(1)}% سنويًا
            </p>
          </div>
        </div>
        
        <div className="h-80">
          <ChartContainer
            config={{
              budget: { label: "الميزانية", color: "#03062f" },
              revenue: { label: "الإيرادات", color: "#29e45c" },
              profit: { label: "الربح", color: "#ffde59" },
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip
                  content={
                    <ChartTooltipContent formatter={(value, name) => [
                      `${value.toLocaleString()} ريال`,
                      name === "budget" ? "الميزانية" : name === "revenue" ? "الإيرادات" : "الربح"
                    ]}/>
                  }
                />
                <Line type="monotone" dataKey="budget" name="الميزانية" stroke="var(--color-budget)" strokeWidth={2} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="revenue" name="الإيرادات" stroke="var(--color-revenue)" strokeWidth={2} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="profit" name="الربح" stroke="var(--color-profit)" strokeWidth={2} activeDot={{ r: 8 }} />
                <Legend formatter={(value) => <span>{value}</span>} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        
        <div className="mt-6 p-4 border rounded-md bg-muted/20">
          <h3 className="font-semibold flex items-center mb-3">
            <Scan className="h-4 w-4 ml-1 text-primary" />
            تحليل العائد على الاستثمار
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start">
              <span className="bg-primary h-2 w-2 mt-1.5 ml-2 rounded-full"></span>
              <span>
                {monthlyROI > 100 ? 
                  <strong className="text-green-600">عائد استثمار ممتاز</strong> : 
                  monthlyROI > 50 ? 
                  <strong className="text-yellow-600">عائد استثمار جيد</strong> : 
                  <strong className="text-red-600">عائد استثمار منخفض</strong>
                }
                : العائد الشهري على الاستثمار التسويقي هو <strong>{monthlyROI.toFixed(1)}%</strong>
              </span>
            </li>
            <li className="flex items-start">
              <span className="bg-primary h-2 w-2 mt-1.5 ml-2 rounded-full"></span>
              <span>
                كل ريال تستثمره في التسويق يعود عليك بـ <strong>{((monthlyROI / 100) + 1).toFixed(2)}</strong> ريال من الأرباح.
              </span>
            </li>
            <li className="flex items-start">
              <span className="bg-primary h-2 w-2 mt-1.5 ml-2 rounded-full"></span>
              <span>
                فترة استرداد الاستثمار التقديرية: <strong>{(100 / monthlyROI).toFixed(1)}</strong> شهر.
              </span>
            </li>
            <li className="flex items-start">
              <span className="bg-primary h-2 w-2 mt-1.5 ml-2 rounded-full"></span>
              <span>
                العائد السنوي التراكمي على الاستثمار: <strong>{annualSummary.annualROI.toFixed(1)}%</strong>
              </span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketingROIAnalysis;
