
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart as PieChartIcon, Info } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface CostBreakdownChartProps {
  costBreakdown: {
    rent: number;
    utilities: number;
    salaries: number;
    marketing: number;
    other: number;
  };
}

const CostBreakdownChart = ({ costBreakdown }: CostBreakdownChartProps) => {
  const COLORS = ['#29e45c', '#9b87f5', '#ffde59', '#f97316', '#3e3f5f'];
  
  const costBreakdownData = [
    { name: 'إيجار', value: costBreakdown.rent },
    { name: 'مرافق', value: costBreakdown.utilities },
    { name: 'رواتب', value: costBreakdown.salaries },
    { name: 'تسويق', value: costBreakdown.marketing },
    { name: 'أخرى', value: costBreakdown.other },
  ];
  
  const hasData = Object.values(costBreakdown).some(value => value > 0);
  
  return (
    <Card className="md:col-span-5 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <PieChartIcon className="h-5 w-5 text-primary" />
          <CardTitle>توزيع التكاليف</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {hasData ? (
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={costBreakdownData.filter(item => item.value > 0)}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, value, percent }) => `${name}: ${percent.toFixed(0)}%`}
                >
                  {costBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} ريال`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[250px] text-center">
            <Info className="h-8 w-8 text-muted-foreground opacity-50 mb-2" />
            <p className="text-muted-foreground">أدخل بيانات التكاليف لعرض الرسم البياني</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CostBreakdownChart;
