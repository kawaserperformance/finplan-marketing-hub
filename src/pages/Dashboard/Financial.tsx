import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  PieChart as PieChartIcon, 
  DollarSign, 
  TrendingUp, 
  Calculator,
  ArrowRight,
  Info,
  LineChart
} from "lucide-react";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Separator } from "@/components/ui/separator";

interface FinancialPlanInfo {
  id: string;
  business_id: string;
  initial_investment: number | null;
  monthly_operating_costs: number | null;
  breakeven_point: string | null;
  created_at: string;
  updated_at: string;
}

const Financial = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [businesses, setBusinesses] = useState<{id: string, name: string}[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [financialInfo, setFinancialInfo] = useState<FinancialPlanInfo | null>(null);
  const [formData, setFormData] = useState({
    initial_investment: 0,
    monthly_operating_costs: 0,
    breakeven_point: '',
  });
  const [products, setProducts] = useState<any[]>([]);
  const [costBreakdown, setCostBreakdown] = useState({
    rent: 0,
    utilities: 0,
    salaries: 0,
    marketing: 0,
    other: 0,
  });

  // New colors palette
  const COLORS = ['#29e45c', '#9b87f5', '#ffde59', '#f97316', '#3e3f5f'];
  
  // New profit trend data
  const generateProfitTrendData = () => {
    const totalMonthlyCost = calculateTotalOperatingCosts();
    const monthlyRevenue = products.length > 0 
      ? products.reduce((acc, p) => acc + (p.price * 30), 0) 
      : totalMonthlyCost * 1.2; // Estimate revenue if no products
    
    const monthlyProfit = monthlyRevenue - totalMonthlyCost;
    
    return [
      { month: 'يناير', profit: monthlyProfit * 0.8 },
      { month: 'فبراير', profit: monthlyProfit * 0.9 },
      { month: 'مارس', profit: monthlyProfit * 1.0 },
      { month: 'أبريل', profit: monthlyProfit * 1.1 },
      { month: 'مايو', profit: monthlyProfit * 1.2 },
      { month: 'يونيو', profit: monthlyProfit * 1.3 },
      { month: 'يوليو', profit: monthlyProfit * 1.25 },
      { month: 'أغسطس', profit: monthlyProfit * 1.4 },
      { month: 'سبتمبر', profit: monthlyProfit * 1.5 },
      { month: 'أكتوبر', profit: monthlyProfit * 1.45 },
      { month: 'نوفمبر', profit: monthlyProfit * 1.6 },
      { month: 'ديسمبر', profit: monthlyProfit * 1.7 },
    ];
  };

  // جلب قائمة الأعمال التجارية
  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        if (!user?.id) return;

        const { data, error } = await supabase
          .from('business_info')
          .select('id, name')
          .eq('user_id', user.id);

        if (error) {
          throw error;
        }

        setBusinesses(data || []);
        if (data && data.length > 0) {
          setSelectedBusinessId(data[0].id);
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات الأعمال: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, [user]);

  // جلب بيانات الخطة المالية عند اختيار نشاط تجاري
  useEffect(() => {
    const fetchFinancialInfo = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('financial_plan')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .maybeSingle();

        if (error) {
          throw error;
        }

        setFinancialInfo(data);
        if (data) {
          setFormData({
            initial_investment: data.initial_investment || 0,
            monthly_operating_costs: data.monthly_operating_costs || 0,
            breakeven_point: data.breakeven_point || '',
          });
        } else {
          setFormData({
            initial_investment: 0,
            monthly_operating_costs: 0,
            breakeven_point: '',
          });
        }
        
        // جلب المنتجات والخدمات
        const { data: productsData, error: productsError } = await supabase
          .from('products_services')
          .select('*')
          .eq('business_id', selectedBusinessId);
          
        if (productsError) {
          throw productsError;
        }
        
        setProducts(productsData || []);
        
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات الخطة المالية: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchFinancialInfo();
  }, [selectedBusinessId]);

  const handleSave = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      // حساب نقطة التعادل بناءً على البيانات المدخلة
      const totalMonthlyCosts = formData.monthly_operating_costs + 
        Object.values(costBreakdown).reduce((acc, curr) => acc + curr, 0);
        
      let breakEvenPoint = '';
      
      if (products.length > 0) {
        // حساب متوسط هامش الربح للمنتجات
        const totalRevenue = products.reduce((acc, product) => acc + product.price, 0);
        const totalCost = products.reduce((acc, product) => acc + product.cost, 0);
        if (totalRevenue > 0) {
          const averageMargin = (totalRevenue - totalCost) / totalRevenue;
          if (averageMargin > 0) {
            const unitsNeeded = Math.ceil(totalMonthlyCosts / averageMargin / (totalRevenue / products.length));
            breakEvenPoint = `تحتاج إلى بيع ${unitsNeeded} وحدة شهرياً للوصول إلى نقطة التعادل`;
          }
        }
      }

      if (financialInfo) {
        // تحديث البيانات الموجودة
        const { error } = await supabase
          .from('financial_plan')
          .update({
            initial_investment: formData.initial_investment,
            monthly_operating_costs: totalMonthlyCosts,
            breakeven_point: breakEvenPoint || formData.breakeven_point,
          })
          .eq('id', financialInfo.id);

        if (error) {
          throw error;
        }

        toast.success('تم تحديث بيانات الخطة المالية بنجاح');
      } else {
        // إنشاء بيانات جديدة
        const { data, error } = await supabase
          .from('financial_plan')
          .insert({
            business_id: selectedBusinessId,
            initial_investment: formData.initial_investment,
            monthly_operating_costs: totalMonthlyCosts,
            breakeven_point: breakEvenPoint,
          })
          .select();

        if (error) {
          throw error;
        }

        setFinancialInfo(data[0]);
        toast.success('تم حفظ بيانات الخطة المالية بنجاح');
      }
      
      // تحديث البيانات المعروضة
      setFormData({
        ...formData,
        monthly_operating_costs: totalMonthlyCosts,
        breakeven_point: breakEvenPoint || formData.breakeven_point
      });
      
    } catch (error: any) {
      toast.error(`خطأ في حفظ بيانات الخطة المالية: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const calculateTotalOperatingCosts = () => {
    return formData.monthly_operating_costs + 
      Object.values(costBreakdown).reduce((acc, curr) => acc + curr, 0);
  };
  
  const calculateAnnualExpenses = () => {
    return calculateTotalOperatingCosts() * 12;
  };
  
  const calculateExpectedAnnualProfit = () => {
    const totalMonthlyRevenue = products.reduce((acc, product) => acc + product.price, 0) * 30; // تقدير تقريبي
    return totalMonthlyRevenue * 12 - calculateAnnualExpenses();
  };
  
  const costBreakdownData = [
    { name: 'إيجار', value: costBreakdown.rent },
    { name: 'مرافق', value: costBreakdown.utilities },
    { name: 'رواتب', value: costBreakdown.salaries },
    { name: 'تسويق', value: costBreakdown.marketing },
    { name: 'أخرى', value: costBreakdown.other },
  ];

  const profitTrendData = generateProfitTrendData();

  if (loading && businesses.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">الخطة المالية</h1>
          <p className="text-muted-foreground mt-2">تحليل التكاليف والربحية والعائد على الاستثمار</p>
        </div>
        <Button className="bg-primary text-white" onClick={handleSave} disabled={saving || !selectedBusinessId}>
          {saving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white ml-2"></div>
              جاري الحفظ...
            </>
          ) : (
            'حفظ الخطة المالية'
          )}
        </Button>
      </div>

      {businesses.length === 0 ? (
        <Card className="border-2 border-dashed">
          <CardHeader>
            <CardTitle className="text-xl">لا يوجد أعمال تجارية</CardTitle>
            <CardDescription className="text-base">
              لا يمكنك إضافة بيانات الخطة المالية حتى تقوم بإنشاء نشاط تجاري أولاً
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-6">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center">
                <DollarSign className="h-5 w-5 text-primary mr-2" />
                اختر النشاط التجاري
              </CardTitle>
              <CardDescription className="text-base">
                اختر النشاط التجاري لعرض وإدارة بيانات الخطة المالية
              </CardDescription>
            </CardHeader>
            <CardContent>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={selectedBusinessId}
                onChange={(e) => setSelectedBusinessId(e.target.value)}
              >
                {businesses.map((business) => (
                  <option key={business.id} value={business.id}>
                    {business.name}
                  </option>
                ))}
              </select>
            </CardContent>
          </Card>

          {loading ? (
            <div className="flex justify-center py-6">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <Card className="md:col-span-5 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <DollarSign className="h-5 w-5 text-primary" />
                      <CardTitle>الاستثمار الأولي</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      حدد رأس المال الاستثماري المطلوب لبدء النشاط التجاري
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="initial_investment">الاستثمار الأولي (بالريال)</Label>
                        <Input
                          id="initial_investment"
                          type="number"
                          value={formData.initial_investment}
                          onChange={(e) => setFormData({ ...formData, initial_investment: parseFloat(e.target.value) || 0 })}
                          className="border-2 focus:border-primary"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="md:col-span-7 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Calculator className="h-5 w-5 text-primary" />
                      <CardTitle>تكاليف التشغيل الشهرية</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      حدد تكاليف التشغيل الشهرية المتوقعة
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="rent">الإيجار</Label>
                          <Input
                            id="rent"
                            type="number"
                            value={costBreakdown.rent}
                            onChange={(e) => setCostBreakdown({ ...costBreakdown, rent: parseFloat(e.target.value) || 0 })}
                            className="border-2 focus:border-primary"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="utilities">المرافق (كهرباء، ماء، إنترنت)</Label>
                          <Input
                            id="utilities"
                            type="number"
                            value={costBreakdown.utilities}
                            onChange={(e) => setCostBreakdown({ ...costBreakdown, utilities: parseFloat(e.target.value) || 0 })}
                            className="border-2 focus:border-primary"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="salaries">الرواتب والأجور</Label>
                          <Input
                            id="salaries"
                            type="number"
                            value={costBreakdown.salaries}
                            onChange={(e) => setCostBreakdown({ ...costBreakdown, salaries: parseFloat(e.target.value) || 0 })}
                            className="border-2 focus:border-primary"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="marketing">التسويق والإعلان</Label>
                          <Input
                            id="marketing"
                            type="number"
                            value={costBreakdown.marketing}
                            onChange={(e) => setCostBreakdown({ ...costBreakdown, marketing: parseFloat(e.target.value) || 0 })}
                            className="border-2 focus:border-primary"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="other">تكاليف أخرى</Label>
                        <Input
                          id="other"
                          type="number"
                          value={costBreakdown.other}
                          onChange={(e) => setCostBreakdown({ ...costBreakdown, other: parseFloat(e.target.value) || 0 })}
                          className="border-2 focus:border-primary"
                        />
                      </div>
                      <div className="pt-2 p-3 bg-muted/20 rounded-lg border">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">إجمالي التكاليف الشهرية:</span>
                          <span className="text-lg font-bold text-primary">{calculateTotalOperatingCosts().toLocaleString()} ريال</span>
                        </div>
                        <div className="flex justify-between items-center pt-1">
                          <span className="font-medium">التكاليف السنوية المتوقعة:</span>
                          <span className="text-lg font-bold">{calculateAnnualExpenses().toLocaleString()} ريال</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <Card className="md:col-span-5 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <PieChartIcon className="h-5 w-5 text-primary" />
                      <CardTitle>توزيع التكاليف</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {Object.values(costBreakdown).some(value => value > 0) ? (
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

                <Card className="md:col-span-7 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      <CardTitle>نقطة التعادل والأرباح</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      تحليل نقطة التعادل والأرباح المتوقعة
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {products.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-48 text-center border-2 border-dashed border-muted rounded-lg p-4">
                          <Info className="h-8 w-8 text-muted-foreground opacity-50 mb-2" />
                          <p className="text-muted-foreground mb-4">لم يتم تعريف منتجات أو خدمات بعد</p>
                          <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
                            <a href="/dashboard/products" className="flex items-center">
                              إضافة منتجات <ArrowRight className="h-4 w-4 mr-2" />
                            </a>
                          </Button>
                        </div>
                      ) : (
                        <>
                          <div className="p-4 border rounded-md bg-muted/20 shadow-sm">
                            <h3 className="font-semibold mb-2">نقطة التعادل</h3>
                            <p className="text-sm">
                              {formData.breakeven_point || "ستُحسب نقطة التعادل تلقائيًا عند حفظ البيانات"}
                            </p>
                          </div>
                          
                          <div className="space-y-2">
                            <Separator />
                            <div className="flex justify-between pt-2">
                              <span>عدد المنتجات/الخدمات:</span>
                              <span className="font-medium">{products.length}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>متوسط سعر البيع:</span>
                              <span className="font-medium">
                                {products.length > 0 
                                  ? (products.reduce((acc, curr) => acc + curr.price, 0) / products.length).toFixed(2)
                                  : 0} ريال
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>متوسط التكلفة المباشرة:</span>
                              <span className="font-medium">
                                {products.length > 0 
                                  ? (products.reduce((acc, curr) => acc + curr.cost, 0) / products.length).toFixed(2)
                                  : 0} ريال
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>متوسط هامش الربح:</span>
                              <span className="font-medium">
                                {products.length > 0 
                                  ? (((products.reduce((acc, curr) => acc + curr.price, 0) - 
                                       products.reduce((acc, curr) => acc + curr.cost, 0)) / 
                                       products.reduce((acc, curr) => acc + curr.price, 0)) * 100).toFixed(2)
                                  : 0}%
                              </span>
                            </div>
                            <Separator />
                            <div className="flex justify-between pt-2">
                              <span className="font-medium">الربح السنوي المتوقع:</span>
                              <span className="font-bold text-primary">
                                {calculateExpectedAnnualProfit().toLocaleString()} ريال
                              </span>
                            </div>
                            {formData.initial_investment > 0 && (
                              <div className="flex justify-between">
                                <span className="font-medium">فترة استرداد الاستثمار:</span>
                                <span className="font-medium">
                                  {calculateExpectedAnnualProfit() > 0
                                    ? `${(formData.initial_investment / calculateExpectedAnnualProfit()).toFixed(2)} سنة`
                                    : 'غير محدد'}
                                </span>
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* رسم بياني جديد لتوقعات الأرباح */}
              <Card className="bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <LineChart className="h-5 w-5 text-primary" />
                    <CardTitle>توقعات الأرباح الشهرية</CardTitle>
                  </div>
                  <CardDescription className="text-base">
                    تحليل توقعات الربح الشهري على مدار السنة
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsLineChart data={profitTrendData} margin={{ top: 20, right: 30, left: 30, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis 
                          label={{ value: 'الربح (ريال)', angle: -90, position: 'insideLeft' }} 
                          tickFormatter={(value) => `${(value/1000).toFixed(0)}ك`} 
                        />
                        <Tooltip formatter={(value) => `${value.toLocaleString()} ريال`} />
                        <Line 
                          type="monotone" 
                          dataKey="profit" 
                          name="الربح" 
                          stroke="#29e45c" 
                          strokeWidth={3}
                          activeDot={{ r: 8 }} 
                        />
                      </RechartsLineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Financial;
