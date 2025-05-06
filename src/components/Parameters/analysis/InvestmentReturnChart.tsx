
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { generateProfitTrendData } from "@/utils/financialUtils";
import { Info } from "lucide-react";

interface InvestmentReturnChartProps {
  initialInvestment: number;
  monthlyProfit: number;
  investmentReturn: number;
}

export const InvestmentReturnChart = ({
  initialInvestment,
  monthlyProfit,
  investmentReturn
}: InvestmentReturnChartProps) => {
  // If there's no profit or investment, show empty state
  if (monthlyProfit <= 0 || initialInvestment <= 0) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>تحليل استرداد الاستثمار</CardTitle>
          <CardDescription>لا توجد بيانات كافية لعرض تحليل استرداد الاستثمار</CardDescription>
        </CardHeader>
        <CardContent className="h-60 flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <Info className="h-10 w-10 mx-auto mb-4 opacity-50" />
            <p>قم بإدخال بيانات الاستثمار والأرباح لعرض تحليل استرداد الاستثمار</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Generate projected profit data for 12 months
  const trendData = generateProfitTrendData(monthlyProfit);
  
  // Calculate cumulative profit over time
  const cumulativeData = trendData.map((item, index) => {
    const cumulativeProfit = trendData
      .slice(0, index + 1)
      .reduce((sum, current) => sum + current.profit, 0);
      
    return {
      ...item,
      cumulativeProfit,
      remainingInvestment: Math.max(initialInvestment - cumulativeProfit, 0)
    };
  });
  
  // Calculate in which month the investment will be recovered
  const recoveryMonthIndex = cumulativeData.findIndex(item => item.cumulativeProfit >= initialInvestment);
  
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>تحليل استرداد الاستثمار</CardTitle>
        <CardDescription>
          تقدير فترة استرداد الاستثمار استناداً إلى الأرباح المتوقعة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-60">
          <ChartContainer
            id="investment-return-chart"
            className="h-full w-full"
            config={{
              "cumulativeProfit": { color: '#29e45c' },
              "remainingInvestment": { color: '#03062f' }
            }}
          >
            <ResponsiveContainer>
              <AreaChart
                data={cumulativeData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `${value.toLocaleString()} ريال`} />
                <Area 
                  type="monotone" 
                  dataKey="cumulativeProfit" 
                  stroke="#29e45c" 
                  fill="#29e45c" 
                  fillOpacity={0.3}
                  name="الربح التراكمي"
                />
                <ReferenceLine
                  y={initialInvestment}
                  stroke="#c60c0c"
                  strokeDasharray="5 5"
                  label={{ 
                    value: `الاستثمار: ${initialInvestment.toLocaleString()} ريال`,
                    position: 'right',
                    fill: "#c60c0c"
                  }}
                />
                {recoveryMonthIndex > -1 && (
                  <ReferenceLine
                    x={cumulativeData[recoveryMonthIndex].month}
                    stroke="#ffde59"
                    strokeDasharray="5 5"
                    label={{
                      value: "نقطة استرداد الاستثمار",
                      position: "top",
                      fill: "#ffde59"
                    }}
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        <div className="mt-4 text-sm text-muted-foreground">
          <div className="font-medium">معلومات استرداد الاستثمار:</div>
          <div className="mt-2 p-2 border rounded-md bg-muted/10 space-y-2">
            <div className="flex justify-between">
              <span>مدة استرداد الاستثمار:</span>
              <span className="font-bold">{investmentReturn.toFixed(2)} سنة</span>
            </div>
            <div className="flex justify-between">
              <span>قيمة الاستثمار:</span>
              <span>{initialInvestment.toLocaleString()} ريال</span>
            </div>
            <div className="flex justify-between">
              <span>الربح الشهري المتوقع:</span>
              <span>{monthlyProfit.toLocaleString()} ريال</span>
            </div>
            <div className="flex justify-between">
              <span>الربح السنوي المتوقع:</span>
              <span>{(monthlyProfit * 12).toLocaleString()} ريال</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentReturnChart;
