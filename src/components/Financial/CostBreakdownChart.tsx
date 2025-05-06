
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart as PieChartIcon, Info, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { exportChartAsImage } from '@/utils/chartExport';
import { toast } from 'sonner';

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
  const chartId = 'cost-breakdown-chart';
  
  const costBreakdownData = [
    { name: 'إيجار', value: costBreakdown.rent },
    { name: 'مرافق', value: costBreakdown.utilities },
    { name: 'رواتب', value: costBreakdown.salaries },
    { name: 'تسويق', value: costBreakdown.marketing },
    { name: 'أخرى', value: costBreakdown.other },
  ];
  
  const hasData = Object.values(costBreakdown).some(value => value > 0);

  const handleExportChart = () => {
    if (!hasData) {
      toast.error('لا توجد بيانات للتصدير');
      return;
    }
    exportChartAsImage(chartId, 'توزيع-التكاليف');
    toast.success('تم تصدير الرسم البياني بنجاح');
  };
  
  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
  
    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize="12"
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };
  
  return (
    <Card className="md:col-span-5 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row justify-between items-center">
        <div className="flex items-center space-x-2 space-x-reverse">
          <PieChartIcon className="h-5 w-5 text-primary" />
          <CardTitle>توزيع التكاليف</CardTitle>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="text-xs flex items-center gap-1"
          onClick={handleExportChart}
          disabled={!hasData}
        >
          <Download className="h-3.5 w-3.5" />
          تصدير
        </Button>
      </CardHeader>
      <CardContent>
        {hasData ? (
          <div className="h-[250px]" id={chartId}>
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
                  labelLine={false}
                  label={renderCustomizedLabel}
                  isAnimationActive={true}
                  animationBegin={0}
                  animationDuration={800}
                >
                  {costBreakdownData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[index % COLORS.length]} 
                      className="hover:opacity-80 transition-opacity cursor-pointer"
                      style={{ filter: 'drop-shadow(0px 2px 3px rgba(0, 0, 0, 0.1))' }}
                    />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `${value.toLocaleString()} ريال`}
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e0e0e0',
                    borderRadius: '6px',
                    padding: '10px',
                    textAlign: 'right'
                  }}
                />
                <Legend 
                  layout="horizontal"
                  verticalAlign="bottom"
                  align="center"
                  formatter={(value, entry) => (
                    <span style={{ color: '#3e3f5f' }}>{value}</span>
                  )}
                />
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
