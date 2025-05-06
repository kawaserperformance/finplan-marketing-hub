
import React, { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Info } from "lucide-react";

interface CostDistributionChartProps {
  monthlyUnits: number;
  unitDirectCost: number;
  monthlyFixedCost: number;
  variableCostPercentage: number;
  sellingPrice: number;
}

export const CostDistributionChart = ({
  monthlyUnits,
  unitDirectCost,
  monthlyFixedCost,
  variableCostPercentage,
  sellingPrice
}: CostDistributionChartProps) => {
  const costData = useMemo(() => {
    if (!monthlyUnits || !unitDirectCost) {
      return [];
    }

    const directCosts = monthlyUnits * unitDirectCost;
    const variableCosts = sellingPrice * monthlyUnits * (variableCostPercentage / 100);
    const totalCosts = directCosts + monthlyFixedCost + variableCosts;
    
    // Only include costs that are not zero
    const data = [];
    
    if (directCosts > 0) {
      data.push({
        name: 'تكاليف مباشرة',
        value: directCosts,
        percentage: (directCosts / totalCosts * 100).toFixed(1)
      });
    }
    
    if (monthlyFixedCost > 0) {
      data.push({
        name: 'تكاليف ثابتة',
        value: monthlyFixedCost,
        percentage: (monthlyFixedCost / totalCosts * 100).toFixed(1)
      });
    }
    
    if (variableCosts > 0) {
      data.push({
        name: 'تكاليف متغيرة',
        value: variableCosts,
        percentage: (variableCosts / totalCosts * 100).toFixed(1)
      });
    }
    
    return data;
  }, [monthlyUnits, unitDirectCost, monthlyFixedCost, variableCostPercentage, sellingPrice]);

  const COLORS = ['#29e45c', '#03062f', '#ffde59'];

  if (costData.length === 0) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>توزيع التكاليف</CardTitle>
          <CardDescription>لا توجد بيانات كافية لعرض توزيع التكاليف</CardDescription>
        </CardHeader>
        <CardContent className="h-60 flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <Info className="h-10 w-10 mx-auto mb-4 opacity-50" />
            <p>قم بإدخال بيانات المعلمات الأساسية لعرض توزيع التكاليف</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>توزيع التكاليف</CardTitle>
        <CardDescription>تحليل توزيع التكاليف الشهرية للنشاط التجاري</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-60">
          <ChartContainer
            id="cost-distribution-chart"
            className="h-full w-full"
            config={{
              "تكاليف مباشرة": { color: '#29e45c' },
              "تكاليف ثابتة": { color: '#03062f' },
              "تكاليف متغيرة": { color: '#ffde59' }
            }}
          >
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={costData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  nameKey="name"
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                >
                  {costData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip formatter={(value) => `${value} ريال`} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-2">
          {costData.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <div className="flex items-center">
                <div 
                  className="w-4 h-4 ml-2 rounded-sm" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }} 
                />
                <span className="text-sm">{item.name}</span>
              </div>
              <div className="text-sm font-medium">
                {item.value.toLocaleString()} ريال ({item.percentage}%)
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default CostDistributionChart;
