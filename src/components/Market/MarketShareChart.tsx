
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { PieChart as PieChartIcon, Info } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface MarketShareChartProps {
  marketShare: number;
  id?: string;
}

const MarketShareChart = ({ marketShare, id = "market-share-chart" }: MarketShareChartProps) => {
  const COLORS = ['#29e45c', '#e0e0e0'];
  
  const marketShareData = [
    { name: 'حصتك السوقية', value: marketShare },
    { name: 'المنافسون', value: 100 - marketShare },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <PieChartIcon className="h-5 w-5 text-primary" />
          <CardTitle>الحصة السوقية</CardTitle>
        </div>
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
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {marketShareData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <ChartTooltip
                    content={
                      <ChartTooltipContent 
                        formatter={(value) => [`${value}%`, 'النسبة']}
                      />
                    }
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
