
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, BarChart2, PieChart } from "lucide-react";
import { ResponsiveContainer, PieChart as RechartPieChart, Pie, Legend, Cell, Tooltip } from "recharts";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from "@/components/ui/table";

interface MarketCompetitorAnalysisProps {
  marketData: any;
  marketingBudget: number;
  marketShareImpact: { current: number; expected: number; competitors: number };
}

const MarketCompetitorAnalysis = ({ 
  marketData, 
  marketingBudget,
  marketShareImpact 
}: MarketCompetitorAnalysisProps) => {
  const COLORS = ['#29e45c', '#03062f', '#ffde59', '#c60c0c', '#0ea5e9'];
  
  // بيانات الحصة السوقية
  const marketShareData = [
    { name: 'حصتنا الحالية', value: marketShareImpact.current },
    { name: 'النمو المتوقع', value: marketShareImpact.expected - marketShareImpact.current },
    { name: 'المنافسين', value: marketShareImpact.competitors - (marketShareImpact.expected - marketShareImpact.current) }
  ];

  // تقييم تنافسية المنتج (بيانات تقديرية)
  const competitiveAnalysis = [
    { factor: 'السعر', us: 8, competitor1: 7, competitor2: 9 },
    { factor: 'الجودة', us: 9, competitor1: 8, competitor2: 7 },
    { factor: 'خدمة العملاء', us: 7, competitor1: 6, competitor2: 8 },
    { factor: 'الابتكار', us: 8, competitor1: 9, competitor2: 6 },
    { factor: 'سهولة الوصول', us: 7, competitor1: 8, competitor2: 7 },
  ];
  
  // استراتيجيات السعر
  const pricingStrategies = [
    { strategy: 'تمييز المنتج', description: 'التركيز على الجودة والمزايا الفريدة لتبرير سعر أعلى', fit: 'عالية' },
    { strategy: 'قيادة التكلفة', description: 'تقديم أسعار أقل من المنافسين مع الحفاظ على هامش ربح معقول', fit: 'متوسطة' },
    { strategy: 'استهداف شريحة', description: 'التركيز على شريحة محددة من السوق وتلبية احتياجاتها', fit: 'عالية' },
    { strategy: 'الترويج المؤقت', description: 'عروض وخصومات مؤقتة لزيادة الوعي واكتساب عملاء جدد', fit: 'عالية' },
  ];

  // تحليل ثغرات السوق
  const marketGapAnalysis = marketData?.competitors 
    ? <>
        <p className="text-sm mb-3">بناءً على تحليل المنافسين "{marketData.competitors}":</p>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>فرصة لتقديم منتجات/خدمات بجودة أعلى مع خدمة عملاء متميزة</li>
          <li>التركيز على الابتكار وتطوير ميزات فريدة غير متوفرة لدى المنافسين</li>
          <li>استهداف شريحة سوقية غير مستهدفة جيداً من قبل المنافسين</li>
        </ul>
      </>
    : <p className="text-sm italic">أضف بيانات المنافسين في صفحة السوق للحصول على تحليل أدق</p>;

  return (
    <div className="space-y-6">
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center space-x-2 space-x-reverse">
            <Users className="h-5 w-5 text-primary" />
            <CardTitle>تحليل المنافسين</CardTitle>
          </div>
          <CardDescription>
            مقارنة وتحليل الوضع التنافسي في السوق
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="mb-3">
                <Label className="text-base font-medium">تأثير استراتيجية التسويق على الحصة السوقية</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  ميزانية تسويق بقيمة {marketingBudget.toLocaleString()} ريال شهرياً 
                  قد تزيد الحصة السوقية من {marketShareImpact.current}% إلى {marketShareImpact.expected.toFixed(1)}%
                </p>
              </div>
              
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartPieChart>
                    <Pie
                      data={marketShareData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      fill="#8884d8"
                      paddingAngle={2}
                      dataKey="value"
                      nameKey="name"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                      labelLine={false}
                    >
                      {marketShareData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${typeof value === 'number' ? value.toFixed(1) : value}%`} />
                    <Legend />
                  </RechartPieChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div>
              <div className="mb-3">
                <Label className="text-base font-medium">تحليل تنافسية المنتج</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  مقارنة تنافسية منتجنا مع المنافسين الرئيسيين (مقياس من 1-10)
                </p>
              </div>
              
              <div className="bg-muted/20 rounded-md border p-3 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>العامل</TableHead>
                      <TableHead>منتجنا</TableHead>
                      <TableHead>المنافس 1</TableHead>
                      <TableHead>المنافس 2</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {competitiveAnalysis.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.factor}</TableCell>
                        <TableCell className={`${item.us >= 8 ? 'text-green-600' : ''} font-medium`}>{item.us}</TableCell>
                        <TableCell>{item.competitor1}</TableCell>
                        <TableCell>{item.competitor2}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="p-4">
                <CardTitle className="text-base flex items-center">
                  <BarChart2 className="h-4 w-4 ml-1 text-primary" />
                  استراتيجيات السعر المناسبة
                </CardTitle>
                <CardDescription>بناءً على تحليل المنافسين والسوق</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الاستراتيجية</TableHead>
                      <TableHead>الملاءمة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pricingStrategies.map((strategy, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <div className="font-medium">{strategy.strategy}</div>
                          <div className="text-xs text-muted-foreground">{strategy.description}</div>
                        </TableCell>
                        <TableCell className={
                          strategy.fit === 'عالية' 
                            ? 'text-green-600 font-medium' 
                            : strategy.fit === 'متوسطة' 
                              ? 'text-amber-600' 
                              : 'text-red-600'
                        }>
                          {strategy.fit}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="p-4">
                <CardTitle className="text-base flex items-center">
                  <TrendingUp className="h-4 w-4 ml-1 text-primary" />
                  تحليل ثغرات السوق
                </CardTitle>
                <CardDescription>فرص النمو والتطوير في السوق</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                {marketGapAnalysis}
                
                <div className="mt-4 p-3 bg-green-50 rounded-md border border-green-100">
                  <p className="text-sm">
                    <span className="font-semibold text-green-800">فرصة:</span> زيادة ميزانية التسويق بنسبة 15-20% مع التركيز على القنوات التي تستهدف العملاء المهتمين بالجودة والابتكار قد تزيد الحصة السوقية بشكل كبير.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MarketCompetitorAnalysis;
