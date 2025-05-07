
import React from 'react';
import { Card } from '@/components/ui/card';
import { BarChart2, LineChart, PieChart } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart as RechartPieChart, Pie, Cell } from 'recharts';

interface ChartCardProps {
  chartType: 'market' | 'financial' | 'marketing';
  className?: string;
}

// بيانات تجريبية للرسوم البيانية
const marketData = [
  { name: '2020', value: 800000 },
  { name: '2021', value: 1000000 },
  { name: '2022', value: 1200000 },
  { name: '2023', value: 1450000 },
  { name: '2024', value: 1700000 },
  { name: '2025', value: 2000000 },
];

const financialData = [
  { name: 'يناير', revenue: 150000, expenses: 100000 },
  { name: 'فبراير', revenue: 180000, expenses: 110000 },
  { name: 'مارس', revenue: 190000, expenses: 105000 },
  { name: 'أبريل', revenue: 220000, expenses: 115000 },
  { name: 'مايو', revenue: 250000, expenses: 125000 },
  { name: 'يونيو', revenue: 280000, expenses: 130000 },
];

const marketingData = [
  { name: 'التسويق الرقمي', value: 45 },
  { name: 'وسائل التواصل', value: 30 },
  { name: 'التسويق التقليدي', value: 15 },
  { name: 'أخرى', value: 10 },
];

const COLORS = ['#29e45c', '#03062f', '#ffde59', '#c1c1cb'];

export const ChartCard = ({ chartType, className = '' }: ChartCardProps) => {
  // تحديد نوع الرسم البياني حسب المدخلات
  const renderChart = () => {
    switch (chartType) {
      case 'market':
        return (
          <div className="relative h-full flex flex-col">
            <div className="absolute top-4 right-4">
              <BarChart2 className="h-6 w-6 text-primary" />
            </div>
            <div className="p-4 py-6 flex-1">
              <h3 className="text-xl font-bold mr-8 mb-1">تحليل السوق المستهدف</h3>
              <p className="text-sm text-muted-foreground mb-4">تطور حجم السوق (بالريال)</p>
              <div className="h-[calc(100%-60px)] min-h-[200px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={marketData}>
                    <Bar dataKey="value" fill="#29e45c" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
      
      case 'financial':
        return (
          <div className="relative h-full flex flex-col">
            <div className="absolute top-4 right-4">
              <LineChart className="h-6 w-6 text-primary" />
            </div>
            <div className="p-4 py-6 flex-1">
              <h3 className="text-xl font-bold mr-8 mb-1">التحليل المالي</h3>
              <p className="text-sm text-muted-foreground mb-4">الإيرادات والمصروفات (بالريال)</p>
              <div className="h-[calc(100%-60px)] min-h-[200px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={financialData}>
                    <Area type="monotone" dataKey="revenue" stroke="#29e45c" fill="#29e45c" fillOpacity={0.2} />
                    <Area type="monotone" dataKey="expenses" stroke="#03062f" fill="#03062f" fillOpacity={0.1} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
      
      case 'marketing':
        return (
          <div className="relative h-full flex flex-col">
            <div className="absolute top-4 right-4">
              <PieChart className="h-6 w-6 text-primary" />
            </div>
            <div className="p-4 py-6 flex-1">
              <h3 className="text-xl font-bold mr-8 mb-1">استراتيجية التسويق</h3>
              <p className="text-sm text-muted-foreground mb-4">توزيع الميزانية التسويقية</p>
              <div className="h-[calc(100%-60px)] min-h-[200px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartPieChart>
                    <Pie
                      data={marketingData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      fill="#8884d8"
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {marketingData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                  </RechartPieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <Card className={`overflow-hidden border shadow-sm ${className}`}>
      {renderChart()}
    </Card>
  );
};
