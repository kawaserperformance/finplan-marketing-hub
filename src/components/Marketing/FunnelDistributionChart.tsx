
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { BarChart as BarChartIcon } from "lucide-react";
import { Slider } from "@/components/ui/slider";

interface FunnelDistributionChartProps {
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
  onFunnelPercentageChange?: (stage: string, value: number) => void;
}

export const FunnelDistributionChart = ({ 
  tofuPercentage, 
  mofuPercentage, 
  bofuPercentage,
  onFunnelPercentageChange 
}: FunnelDistributionChartProps) => {
  
  const data = [
    { name: 'أعلى القمع (TOFU)', value: tofuPercentage },
    { name: 'منتصف القمع (MOFU)', value: mofuPercentage },
    { name: 'أسفل القمع (BOFU)', value: bofuPercentage },
  ];
  
  const COLORS = ['#29e45c', '#03062f', '#ffde59'];

  const handleStageChange = (stage: string, value: number) => {
    if (onFunnelPercentageChange) {
      onFunnelPercentageChange(stage, value);
    }
  };
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <BarChartIcon className="h-5 w-5 text-primary" />
          <CardTitle>توزيع القمع التسويقي</CardTitle>
        </div>
        <CardDescription>
          توزيع ميزانية التسويق على مراحل القمع التسويقي المختلفة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-md font-semibold mb-4">توزيع الميزانية على مراحل القمع التسويقي</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="flex flex-col justify-center">
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-primary rounded-sm ml-2"></div>
                    <span>أعلى القمع (TOFU)</span>
                  </div>
                  <span className="font-medium">{tofuPercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div className="bg-primary h-2 rounded-full" style={{width: `${tofuPercentage}%`}}></div>
                </div>
                {onFunnelPercentageChange && (
                  <Slider
                    value={[tofuPercentage]}
                    min={0}
                    max={100}
                    step={1}
                    onValueChange={(value) => handleStageChange('tofu', value[0])}
                    className="my-2"
                  />
                )}
                <p className="text-sm text-muted-foreground">زيادة الوعي وجذب العملاء المحتملين</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-secondary rounded-sm ml-2"></div>
                    <span>منتصف القمع (MOFU)</span>
                  </div>
                  <span className="font-medium">{mofuPercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div className="bg-secondary h-2 rounded-full" style={{width: `${mofuPercentage}%`}}></div>
                </div>
                {onFunnelPercentageChange && (
                  <Slider
                    value={[mofuPercentage]}
                    min={0}
                    max={100}
                    step={1}
                    onValueChange={(value) => handleStageChange('mofu', value[0])}
                    className="my-2"
                  />
                )}
                <p className="text-sm text-muted-foreground">تنمية العلاقة مع العملاء المحتملين وتثقيفهم</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-accent rounded-sm ml-2"></div>
                    <span>أسفل القمع (BOFU)</span>
                  </div>
                  <span className="font-medium">{bofuPercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div className="bg-accent h-2 rounded-full" style={{width: `${bofuPercentage}%`}}></div>
                </div>
                {onFunnelPercentageChange && (
                  <Slider
                    value={[bofuPercentage]}
                    min={0}
                    max={100}
                    step={1}
                    onValueChange={(value) => handleStageChange('bofu', value[0])}
                    className="my-2"
                  />
                )}
                <p className="text-sm text-muted-foreground">تحويل العملاء المحتملين إلى عملاء فعليين</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
