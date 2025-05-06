
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, BarChart2, PieChart, Target, ArrowLeft, ArrowRight } from "lucide-react";
import { ResponsiveContainer, PieChart as RechartPieChart, Pie, Legend, Cell, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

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
  
  // بيانات رادار المقارنة
  const radarData = [
    { subject: 'السعر', us: 8, competitor1: 7, competitor2: 9, fullMark: 10 },
    { subject: 'الجودة', us: 9, competitor1: 8, competitor2: 7, fullMark: 10 },
    { subject: 'خدمة العملاء', us: 7, competitor1: 6, competitor2: 8, fullMark: 10 },
    { subject: 'الابتكار', us: 8, competitor1: 9, competitor2: 6, fullMark: 10 },
    { subject: 'التسويق', us: 6, competitor1: 9, competitor2: 7, fullMark: 10 },
    { subject: 'الوصول', us: 7, competitor1: 8, competitor2: 7, fullMark: 10 },
  ];
  
  // استراتيجيات السعر
  const pricingStrategies = [
    { strategy: 'تمييز المنتج', description: 'التركيز على الجودة والمزايا الفريدة لتبرير سعر أعلى', fit: 'عالية', impactScore: 8 },
    { strategy: 'قيادة التكلفة', description: 'تقديم أسعار أقل من المنافسين مع الحفاظ على هامش ربح معقول', fit: 'متوسطة', impactScore: 6 },
    { strategy: 'استهداف شريحة', description: 'التركيز على شريحة محددة من السوق وتلبية احتياجاتها', fit: 'عالية', impactScore: 9 },
    { strategy: 'الترويج المؤقت', description: 'عروض وخصومات مؤقتة لزيادة الوعي واكتساب عملاء جدد', fit: 'عالية', impactScore: 7 },
  ];

  // استراتيجيات مواجهة المنافسين
  const counterStrategies = [
    { strategy: 'تحسين القيمة', description: 'تقديم قيمة أعلى للعميل مقارنة بالمنافسين بنفس السعر', strength: 'عالية', competitor: 'عام' },
    { strategy: 'التمايز التقني', description: 'التركيز على الميزات التقنية المتقدمة التي يفتقدها المنافسون', strength: 'عالية', competitor: 'المنافس 1' },
    { strategy: 'خدمة متميزة', description: 'التفوق في خدمة العملاء وسرعة الاستجابة', strength: 'متوسطة', competitor: 'المنافس 2' },
    { strategy: 'شراكات استراتيجية', description: 'تكوين شراكات استراتيجية تمنحك ميزة تنافسية', strength: 'عالية', competitor: 'عام' },
  ];

  // تحليل ثغرات السوق
  const marketGapAnalysis = marketData?.competitors 
    ? <>
        <p className="text-sm mb-3">بناءً على تحليل المنافسين "{marketData.competitors}":</p>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>فرصة لتقديم منتجات/خدمات بجودة أعلى مع خدمة عملاء متميزة</li>
          <li>التركيز على الابتكار وتطوير ميزات فريدة غير متوفرة لدى المنافسين</li>
          <li>استهداف شريحة سوقية غير مستهدفة جيداً من قبل المنافسين</li>
          <li>تحسين تجربة المستخدم وسهولة الوصول للخدمة مقارنة بالمنافسين</li>
          <li>استغلال قنوات تسويقية غير مستغلة من قبل المنافسين</li>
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
          <Tabs defaultValue="overview">
            <TabsList className="mb-6 grid w-full grid-cols-3">
              <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
              <TabsTrigger value="comparison">المقارنة التنافسية</TabsTrigger>
              <TabsTrigger value="strategies">الاستراتيجيات</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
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
            </TabsContent>
            
            <TabsContent value="comparison">
              <div className="flex flex-col gap-6">
                <div className="h-80 bg-muted/10 rounded-lg border p-4">
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold mb-1">تقييم تنافسي على رادار</h3>
                    <p className="text-sm text-muted-foreground">مقارنة أداء منتجنا مع المنافسين في عدة عوامل</p>
                  </div>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis angle={30} domain={[0, 10]} />
                      <Radar name="منتجنا" dataKey="us" stroke="#29e45c" fill="#29e45c" fillOpacity={0.6} />
                      <Radar name="المنافس 1" dataKey="competitor1" stroke="#03062f" fill="#03062f" fillOpacity={0.6} />
                      <Radar name="المنافس 2" dataKey="competitor2" stroke="#ffde59" fill="#ffde59" fillOpacity={0.6} />
                      <Legend />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">نقاط القوة مقارنة بالمنافسين</h3>
                    <div className="space-y-2">
                      <div className="p-3 border rounded-md bg-green-50">
                        <h4 className="text-sm font-semibold text-green-800">الجودة</h4>
                        <p className="text-xs">تتفوق منتجاتنا في الجودة على منافسينا بفارق واضح، وهي ميزة يمكن استغلالها في الحملات التسويقية.</p>
                      </div>
                      <div className="p-3 border rounded-md bg-green-50">
                        <h4 className="text-sm font-semibold text-green-800">خدمة العملاء</h4>
                        <p className="text-xs">نقدم خدمة عملاء متميزة مقارنة بالمنافس الأول، والتي يمكن تعزيزها لجذب عملاء جدد.</p>
                      </div>
                      <div className="p-3 border rounded-md bg-green-50">
                        <h4 className="text-sm font-semibold text-green-800">السعر</h4>
                        <p className="text-xs">تقدم منتجاتنا قيمة جيدة مقابل السعر مقارنة بالمنافس الثاني.</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-3">نقاط الضعف مقارنة بالمنافسين</h3>
                    <div className="space-y-2">
                      <div className="p-3 border rounded-md bg-red-50">
                        <h4 className="text-sm font-semibold text-red-800">التسويق</h4>
                        <p className="text-xs">ينفذ المنافس الأول حملات تسويقية أكثر فعالية، مما يتطلب تحسين استراتيجيتنا التسويقية.</p>
                      </div>
                      <div className="p-3 border rounded-md bg-red-50">
                        <h4 className="text-sm font-semibold text-red-800">الابتكار</h4>
                        <p className="text-xs">يتفوق المنافس الأول في تقديم منتجات مبتكرة، مما يتطلب منا زيادة الاستثمار في البحث والتطوير.</p>
                      </div>
                      <div className="p-3 border rounded-md bg-red-50">
                        <h4 className="text-sm font-semibold text-red-800">سهولة الوصول</h4>
                        <p className="text-xs">لدى المنافسين شبكة توزيع أوسع، مما يتطلب تحسين قنوات التوزيع لدينا.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="strategies">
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
                          <TableHead>التأثير</TableHead>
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
                            <TableCell>
                              <div className="w-full bg-muted h-2 rounded-full">
                                <div 
                                  className="bg-primary h-2 rounded-full" 
                                  style={{ width: `${strategy.impactScore * 10}%` }}
                                ></div>
                              </div>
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
                      <Target className="h-4 w-4 ml-1 text-primary" />
                      استراتيجيات مواجهة المنافسين
                    </CardTitle>
                    <CardDescription>خطط لمواجهة استراتيجيات المنافسين</CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>الاستراتيجية</TableHead>
                          <TableHead>المنافس</TableHead>
                          <TableHead>الفعالية</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {counterStrategies.map((strategy, index) => (
                          <TableRow key={index}>
                            <TableCell>
                              <div className="font-medium">{strategy.strategy}</div>
                              <div className="text-xs text-muted-foreground">{strategy.description}</div>
                            </TableCell>
                            <TableCell>
                              <Badge variant={strategy.competitor === 'عام' ? 'outline' : 'secondary'}>
                                {strategy.competitor}
                              </Badge>
                            </TableCell>
                            <TableCell className={
                              strategy.strength === 'عالية' 
                                ? 'text-green-600 font-medium' 
                                : strategy.strength === 'متوسطة' 
                                  ? 'text-amber-600' 
                                  : 'text-red-600'
                            }>
                              {strategy.strength}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
                
                <Card className="md:col-span-2">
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
                    
                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-semibold">توصية استراتيجية:</h4>
                        <p className="text-xs text-muted-foreground">التركيز على استراتيجية التمييز واستهداف الشرائح المهتمة بالجودة</p>
                      </div>
                      <div className="flex items-center">
                        <Badge className="bg-green-600">
                          توصية مثالية
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default MarketCompetitorAnalysis;
