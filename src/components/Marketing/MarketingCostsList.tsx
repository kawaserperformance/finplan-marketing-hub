
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart as BarChartIcon, Plus, Info } from "lucide-react";

export interface MarketingCost {
  id: string;
  business_id: string;
  name: string;
  category: string;
  description: string | null;
  cost: number;
}

interface MarketingCostsListProps {
  costs: MarketingCost[];
  onAddCost: () => void;
  onEditCost: (cost: MarketingCost) => void;
  onDeleteCost: (id: string) => void;
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
}

const MarketingCostsList = ({ 
  costs, 
  onAddCost, 
  onEditCost, 
  onDeleteCost,
  tofuPercentage,
  mofuPercentage,
  bofuPercentage
}: MarketingCostsListProps) => {
  
  const COLORS = ['#29e45c', '#03062f', '#ffde59', '#c60c0c', '#3e3f5f', '#8884d8'];
  
  const calculateTotalMarketingCosts = () => {
    return costs.reduce((acc, cost) => acc + cost.cost, 0);
  };
  
  const getCostsForCategory = (category: string) => {
    return costs.filter(cost => cost.category.toLowerCase() === category.toLowerCase());
  };
  
  const costsByCategoryData = [
    { name: 'اكتساب (TOFU)', value: getCostsForCategory('اكتساب').reduce((acc, cost) => acc + cost.cost, 0) },
    { name: 'تنمية (MOFU)', value: getCostsForCategory('تنمية').reduce((acc, cost) => acc + cost.cost, 0) },
    { name: 'تحويل (BOFU)', value: getCostsForCategory('تحويل').reduce((acc, cost) => acc + cost.cost, 0) },
    { name: 'أخرى', value: getCostsForCategory('أخرى').reduce((acc, cost) => acc + cost.cost, 0) },
  ];
  
  const funnelDistributionData = [
    { name: 'أعلى القمع (TOFU)', value: tofuPercentage, fill: '#29e45c' },
    { name: 'منتصف القمع (MOFU)', value: mofuPercentage, fill: '#03062f' },
    { name: 'أسفل القمع (BOFU)', value: bofuPercentage, fill: '#ffde59' },
  ];
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <BarChartIcon className="h-5 w-5 text-primary" />
            <CardTitle>تكاليف التسويق</CardTitle>
          </div>
          <Button onClick={onAddCost} size="sm">
            <Plus className="ml-2 h-4 w-4" /> إضافة تكلفة
          </Button>
        </div>
        <CardDescription>
          إدارة تكاليف التسويق المختلفة وتوزيعها على مراحل القمع التسويقي
        </CardDescription>
      </CardHeader>
      <CardContent>
        {costs.length === 0 ? (
          <div className="text-center py-8">
            <Info className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
            <p className="mt-2 text-muted-foreground">لا توجد تكاليف تسويقية بعد</p>
            <Button 
              onClick={onAddCost}
              className="mt-4 bg-primary text-white"
            >
              <Plus className="ml-2 h-4 w-4" /> إضافة تكلفة تسويق
            </Button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-right py-2 px-2 font-medium">الاسم</th>
                    <th className="text-right py-2 px-2 font-medium">الفئة</th>
                    <th className="text-right py-2 px-2 font-medium">التكلفة (ريال)</th>
                    <th className="text-right py-2 px-2 font-medium">وصف</th>
                    <th className="text-right py-2 px-2 font-medium">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {costs.map((cost) => (
                    <tr key={cost.id} className="border-b">
                      <td className="py-3 px-2">{cost.name}</td>
                      <td className="py-3 px-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          cost.category === 'اكتساب' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                          cost.category === 'تنمية' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
                          cost.category === 'تحويل' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' :
                          'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
                        }`}>
                          {cost.category}
                        </span>
                      </td>
                      <td className="py-3 px-2">{cost.cost.toLocaleString()}</td>
                      <td className="py-3 px-2 max-w-xs truncate">{cost.description}</td>
                      <td className="py-3 px-2">
                        <div className="flex space-x-2 space-x-reverse">
                          <Button variant="ghost" size="sm" onClick={() => onEditCost(cost)}>
                            تعديل
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => onDeleteCost(cost.id)}>
                            حذف
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t">
                    <td className="py-3 px-2 font-bold" colSpan={2}>الإجمالي</td>
                    <td className="py-3 px-2 font-bold text-primary">{calculateTotalMarketingCosts().toLocaleString()} ريال</td>
                    <td colSpan={2}></td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div>
                <h3 className="text-md font-semibold mb-4">توزيع التكاليف حسب مراحل القمع التسويقي</h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={costsByCategoryData.filter(item => item.value > 0)}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        {costsByCategoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value} ريال`} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div>
                <h3 className="text-md font-semibold mb-4">توزيع الميزانية على مراحل القمع التسويقي</h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={funnelDistributionData}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Bar dataKey="value" fill="#8884d8" name="النسبة المئوية">
                        {funnelDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default MarketingCostsList;
