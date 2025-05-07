
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { PieChart as PieChartIcon, Info } from "lucide-react";
import { ChartContainer } from "@/components/ui/chart";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface MarketShareChartProps {
  marketShare: number;
  id?: string;
  animated?: boolean;
}

const MarketShareChart = ({ marketShare, id = "market-share-chart", animated = true }: MarketShareChartProps) => {
  const COLORS = ['#29e45c', '#e0e0e0'];
  
  const marketShareData = [
    { name: 'حصتك السوقية', value: marketShare },
    { name: 'المنافسون', value: 100 - marketShare },
  ];

  // تعديل زاوية البدء للرسم البياني
  const startAngle = 90; // البدء من الأعلى
  const endAngle = startAngle + 360;
  
  const renderTooltipContent = ({ payload, label }: any) => {
    if (!payload || !payload.length) return null;
    
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid gap-1.5 p-2">
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center gap-2">
              <div
                className="h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="min-w-24 flex-1 font-medium text-muted-foreground">
                {entry.name}
              </span>
              <span className="font-medium tabular-nums">
                {`${entry.value}%`}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Card className="hover:shadow-md transition-all duration-300">
      <CardHeader className="pb-2">
        <div className="flex items-center space-x-2 space-x-reverse">
          <PieChartIcon className="h-5 w-5 text-primary" />
          <CardTitle>الحصة السوقية</CardTitle>
        </div>
        <CardDescription>النسبة المئوية من إجمالي حجم السوق</CardDescription>
      </CardHeader>
      <CardContent>
        {marketShare > 0 ? (
          <div className="h-[220px]" id={id}>
            <ChartContainer
              id={id}
              config={{
                "حصتك السوقية": { color: '#29e45c' },
                "المنافسون": { color: '#e0e0e0' }
              }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={marketShareData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    startAngle={startAngle}
                    endAngle={endAngle}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    labelLine={{ stroke: '#8884d8', strokeWidth: 0.5, opacity: 0.8 }}
                    isAnimationActive={animated}
                    animationDuration={1000}
                    animationBegin={0}
                  >
                    {marketShareData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]} 
                        style={{
                          filter: index === 0 ? 'drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))' : 'none',
                        }}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={renderTooltipContent} />
                  <Legend
                    verticalAlign="bottom"
                    align="center"
                    layout="horizontal"
                    iconType="circle"
                    iconSize={10}
                    formatter={(value) => (
                      <span className="text-xs font-medium" style={{color: '#3e3f5f'}}>{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[220px] text-center">
            <Info className="h-8 w-8 text-muted-foreground opacity-50 mb-2" />
            <p className="text-muted-foreground">أدخل حصتك السوقية المتوقعة لعرض الرسم البياني</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MarketShareChart;
