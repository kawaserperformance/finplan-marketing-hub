
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Calculator, 
  BarChart3, 
  Settings,
  Info,
  HelpCircle
} from "lucide-react";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface BusinessParameters {
  id: string;
  business_id: string;
  monthly_units: number | null;
  unit_direct_cost: number | null;
  monthly_fixed_cost: number | null;
  profit_margin_percentage: number | null;
  variable_cost_percentage: number | null;
  initial_investment: number | null;
  tofu_percentage: number | null;
  mofu_percentage: number | null;
  bofu_percentage: number | null;
}

const Parameters = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [businesses, setBusinesses] = useState<{id: string, name: string}[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [businessParams, setBusinessParams] = useState<BusinessParameters | null>(null);
  
  const [formData, setFormData] = useState({
    monthly_units: 0,
    unit_direct_cost: 0,
    monthly_fixed_cost: 0,
    profit_margin_percentage: 0,
    variable_cost_percentage: 0,
    initial_investment: 0,
    tofu_percentage: 40,
    mofu_percentage: 30,
    bofu_percentage: 30,
  });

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

  // جلب معلمات النشاط التجاري عند اختيار نشاط تجاري
  useEffect(() => {
    const fetchBusinessParameters = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('business_parameters')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .maybeSingle();

        if (error) {
          throw error;
        }

        setBusinessParams(data);
        if (data) {
          setFormData({
            monthly_units: data.monthly_units || 0,
            unit_direct_cost: data.unit_direct_cost || 0,
            monthly_fixed_cost: data.monthly_fixed_cost || 0,
            profit_margin_percentage: data.profit_margin_percentage || 0,
            variable_cost_percentage: data.variable_cost_percentage || 0,
            initial_investment: data.initial_investment || 0,
            tofu_percentage: data.tofu_percentage || 40,
            mofu_percentage: data.mofu_percentage || 30,
            bofu_percentage: data.bofu_percentage || 30,
          });
        } else {
          setFormData({
            monthly_units: 0,
            unit_direct_cost: 0,
            monthly_fixed_cost: 0,
            profit_margin_percentage: 0,
            variable_cost_percentage: 0,
            initial_investment: 0,
            tofu_percentage: 40,
            mofu_percentage: 30,
            bofu_percentage: 30,
          });
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب معلمات النشاط التجاري: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinessParameters();
  }, [selectedBusinessId]);

  const handleSave = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    // التحقق من أن مجموع نسب القمع التسويقي يساوي 100%
    const funnelTotal = formData.tofu_percentage + formData.mofu_percentage + formData.bofu_percentage;
    if (funnelTotal !== 100) {
      toast.error(`مجموع نسب القمع التسويقي يجب أن يكون 100%، القيمة الحالية: ${funnelTotal}%`);
      return;
    }

    setSaving(true);
    try {
      if (businessParams) {
        // تحديث البيانات الموجودة
        const { error } = await supabase
          .from('business_parameters')
          .update({
            monthly_units: formData.monthly_units,
            unit_direct_cost: formData.unit_direct_cost,
            monthly_fixed_cost: formData.monthly_fixed_cost,
            profit_margin_percentage: formData.profit_margin_percentage,
            variable_cost_percentage: formData.variable_cost_percentage,
            initial_investment: formData.initial_investment,
            tofu_percentage: formData.tofu_percentage,
            mofu_percentage: formData.mofu_percentage,
            bofu_percentage: formData.bofu_percentage,
          })
          .eq('id', businessParams.id);

        if (error) {
          throw error;
        }

        toast.success('تم تحديث معلمات النشاط التجاري بنجاح');
      } else {
        // إنشاء بيانات جديدة
        const { data, error } = await supabase
          .from('business_parameters')
          .insert({
            business_id: selectedBusinessId,
            monthly_units: formData.monthly_units,
            unit_direct_cost: formData.unit_direct_cost,
            monthly_fixed_cost: formData.monthly_fixed_cost,
            profit_margin_percentage: formData.profit_margin_percentage,
            variable_cost_percentage: formData.variable_cost_percentage,
            initial_investment: formData.initial_investment,
            tofu_percentage: formData.tofu_percentage,
            mofu_percentage: formData.mofu_percentage,
            bofu_percentage: formData.bofu_percentage,
          })
          .select();

        if (error) {
          throw error;
        }

        setBusinessParams(data[0]);
        toast.success('تم حفظ معلمات النشاط التجاري بنجاح');
      }
    } catch (error: any) {
      toast.error(`خطأ في حفظ معلمات النشاط التجاري: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const calculateSellingPrice = () => {
    if (formData.unit_direct_cost === 0 || formData.profit_margin_percentage === 0) {
      return 0;
    }
    
    // سعر البيع = التكلفة المباشرة / (1 - نسبة هامش الربح)
    return formData.unit_direct_cost / (1 - (formData.profit_margin_percentage / 100));
  };
  
  const calculateBreakEvenPoint = () => {
    if (formData.monthly_fixed_cost === 0) return 0;
    
    const sellingPrice = calculateSellingPrice();
    if (sellingPrice === 0) return 0;
    
    // نقطة التعادل بالوحدات = التكاليف الثابتة / (سعر البيع - التكلفة المتغيرة)
    const variableCost = formData.unit_direct_cost + (sellingPrice * formData.variable_cost_percentage / 100);
    return formData.monthly_fixed_cost / (sellingPrice - variableCost);
  };
  
  const calculateMonthlyProfit = () => {
    const sellingPrice = calculateSellingPrice();
    const variableCost = formData.unit_direct_cost + (sellingPrice * formData.variable_cost_percentage / 100);
    
    // الربح الشهري = (سعر البيع - التكلفة المتغيرة) * عدد الوحدات - التكاليف الثابتة
    return ((sellingPrice - variableCost) * formData.monthly_units) - formData.monthly_fixed_cost;
  };
  
  const calculateInvestmentReturn = () => {
    if (formData.initial_investment === 0) return 0;
    
    const annualProfit = calculateMonthlyProfit() * 12;
    if (annualProfit <= 0) return 0;
    
    // فترة استرداد الاستثمار = قيمة الاستثمار الأولي / الربح السنوي
    return formData.initial_investment / annualProfit;
  };
  
  const updateFunnelPercentage = (stage: string, value: number) => {
    // حساب المجموع الحالي بدون المرحلة المحددة
    const otherStages = ['tofu', 'mofu', 'bofu'].filter(s => s !== stage);
    const currentTotal = otherStages.reduce((acc, s) => acc + formData[`${s}_percentage` as keyof typeof formData] as number, 0);
    
    // التأكد من أن المجموع لا يتجاوز 100%
    const maxAllowed = 100 - currentTotal;
    const newValue = Math.min(value, maxAllowed);
    
    setFormData(prev => ({
      ...prev,
      [`${stage}_percentage`]: newValue
    } as typeof formData));
    
    // تعديل باقي النسب بالتساوي للحفاظ على المجموع 100%
    const remainingPercentage = 100 - (newValue + currentTotal);
    if (remainingPercentage > 0) {
      const perStageAdjustment = remainingPercentage / otherStages.length;
      
      otherStages.forEach(s => {
        setFormData(prev => ({
          ...prev,
          [`${s}_percentage`]: (prev[`${s}_percentage` as keyof typeof formData] as number) + perStageAdjustment
        } as typeof formData));
      });
    }
  };

  if (loading && businesses.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">المعلمات الحسابية</h1>
        <p className="text-muted-foreground mt-2">إدارة المعلمات الحسابية للنشاط التجاري</p>
      </div>

      {businesses.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>لا يوجد أعمال تجارية</CardTitle>
            <CardDescription>
              لا يمكنك إضافة معلمات حسابية حتى تقوم بإنشاء نشاط تجاري أولاً
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>اختر النشاط التجاري</CardTitle>
              <CardDescription>
                اختر النشاط التجاري لعرض وإدارة المعلمات الحسابية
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
            <TooltipProvider>
              <Tabs defaultValue="basic">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="basic">معلمات أساسية</TabsTrigger>
                  <TabsTrigger value="marketing">معلمات التسويق</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basic">
                  <div className="grid md:grid-cols-2 gap-6 mt-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Calculator className="h-5 w-5 text-primary" />
                          <CardTitle>معلمات التكلفة والإنتاج</CardTitle>
                        </div>
                        <CardDescription>
                          تحديد معلمات الإنتاج والتكاليف المباشرة
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Label htmlFor="monthly_units" className="ml-1">الوحدات الشهرية</Label>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <HelpCircle className="h-4 w-4 text-muted-foreground" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="w-[200px]">عدد الوحدات المتوقع إنتاجها أو بيعها شهرياً</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <Input
                            id="monthly_units"
                            type="number"
                            value={formData.monthly_units}
                            onChange={(e) => setFormData({ ...formData, monthly_units: parseInt(e.target.value) || 0 })}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Label htmlFor="unit_direct_cost" className="ml-1">تكلفة الوحدة المباشرة (ريال)</Label>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <HelpCircle className="h-4 w-4 text-muted-foreground" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="w-[200px]">التكلفة المباشرة لإنتاج وحدة واحدة من المنتج أو تقديم الخدمة</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <Input
                            id="unit_direct_cost"
                            type="number"
                            value={formData.unit_direct_cost}
                            onChange={(e) => setFormData({ ...formData, unit_direct_cost: parseFloat(e.target.value) || 0 })}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Label htmlFor="monthly_fixed_cost" className="ml-1">التكلفة الثابتة الشهرية (ريال)</Label>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <HelpCircle className="h-4 w-4 text-muted-foreground" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="w-[200px]">التكاليف الثابتة التي لا تتغير بتغير حجم الإنتاج مثل الإيجار والرواتب</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <Input
                            id="monthly_fixed_cost"
                            type="number"
                            value={formData.monthly_fixed_cost}
                            onChange={(e) => setFormData({ ...formData, monthly_fixed_cost: parseFloat(e.target.value) || 0 })}
                          />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Settings className="h-5 w-5 text-primary" />
                          <CardTitle>معلمات الربحية والاستثمار</CardTitle>
                        </div>
                        <CardDescription>
                          تحديد معلمات الربحية والاستثمار والتكاليف المتغيرة
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Label htmlFor="profit_margin_percentage" className="ml-1">نسبة هامش الربح (%)</Label>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <HelpCircle className="h-4 w-4 text-muted-foreground" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="w-[200px]">النسبة المئوية للربح المستهدف من سعر البيع</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <Input
                            id="profit_margin_percentage"
                            type="number"
                            min="0"
                            max="100"
                            value={formData.profit_margin_percentage}
                            onChange={(e) => {
                              const value = parseFloat(e.target.value);
                              setFormData({ 
                                ...formData, 
                                profit_margin_percentage: value > 100 ? 100 : value < 0 ? 0 : value || 0
                              });
                            }}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Label htmlFor="variable_cost_percentage" className="ml-1">نسبة التكاليف المتغيرة (%)</Label>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <HelpCircle className="h-4 w-4 text-muted-foreground" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="w-[200px]">نسبة التكاليف التي تتغير مع حجم المبيعات مثل العمولات</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <Input
                            id="variable_cost_percentage"
                            type="number"
                            min="0"
                            max="100"
                            value={formData.variable_cost_percentage}
                            onChange={(e) => {
                              const value = parseFloat(e.target.value);
                              setFormData({ 
                                ...formData, 
                                variable_cost_percentage: value > 100 ? 100 : value < 0 ? 0 : value || 0
                              });
                            }}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Label htmlFor="initial_investment" className="ml-1">الاستثمار الأولي (ريال)</Label>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <HelpCircle className="h-4 w-4 text-muted-foreground" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="w-[200px]">رأس المال المستثمر لبدء النشاط التجاري</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <Input
                            id="initial_investment"
                            type="number"
                            value={formData.initial_investment}
                            onChange={(e) => setFormData({ ...formData, initial_investment: parseFloat(e.target.value) || 0 })}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <Card className="mt-6">
                    <CardHeader>
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <BarChart3 className="h-5 w-5 text-primary" />
                        <CardTitle>تحليل المعلمات الحسابية</CardTitle>
                      </div>
                      <CardDescription>
                        نتائج حسابية مبنية على المعلمات المدخلة
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      {(formData.unit_direct_cost === 0 && formData.profit_margin_percentage === 0) ? (
                        <div className="flex flex-col items-center justify-center h-48 text-center">
                          <Info className="h-8 w-8 text-muted-foreground opacity-50 mb-2" />
                          <p className="text-muted-foreground mb-4">أدخل معلمات التكلفة والربحية لعرض التحليلات الحسابية</p>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          <div className="grid md:grid-cols-2 gap-6">
                            <div className="p-4 border rounded-md bg-muted/20 space-y-2">
                              <div className="flex justify-between">
                                <h3 className="font-semibold">سعر البيع المقترح للوحدة:</h3>
                                <span className="font-bold text-primary">{calculateSellingPrice().toFixed(2)} ريال</span>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                بناءً على تكلفة الوحدة المباشرة ونسبة هامش الربح المستهدفة
                              </p>
                            </div>
                            
                            <div className="p-4 border rounded-md bg-muted/20 space-y-2">
                              <div className="flex justify-between">
                                <h3 className="font-semibold">نقطة التعادل الشهرية:</h3>
                                <span className="font-bold text-primary">{Math.ceil(calculateBreakEvenPoint())} وحدة</span>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                عدد الوحدات التي يجب بيعها شهرياً للوصول لنقطة التعادل
                              </p>
                            </div>
                          </div>
                          
                          <div className="grid md:grid-cols-2 gap-6">
                            <div className="p-4 border rounded-md bg-muted/20 space-y-2">
                              <div className="flex justify-between">
                                <h3 className="font-semibold">الربح الشهري المتوقع:</h3>
                                <span className={`font-bold ${calculateMonthlyProfit() >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                  {calculateMonthlyProfit().toFixed(2)} ريال
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                بناءً على الوحدات الشهرية وسعر البيع والتكاليف
                              </p>
                            </div>
                            
                            <div className="p-4 border rounded-md bg-muted/20 space-y-2">
                              <div className="flex justify-between">
                                <h3 className="font-semibold">فترة استرداد الاستثمار:</h3>
                                <span className="font-bold text-primary">
                                  {calculateInvestmentReturn() > 0 
                                    ? `${calculateInvestmentReturn().toFixed(2)} سنة` 
                                    : 'غير محدد'}
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                الوقت اللازم لاسترداد الاستثمار الأولي من الأرباح
                              </p>
                            </div>
                          </div>
                          
                          <Separator />
                          
                          <div className="space-y-2">
                            <h3 className="font-semibold">المعلمات الإضافية المشتقة:</h3>
                            <div className="grid md:grid-cols-3 gap-4">
                              <div>
                                <p className="text-sm font-medium">إجمالي المبيعات الشهرية:</p>
                                <p className="text-lg font-bold">
                                  {(calculateSellingPrice() * formData.monthly_units).toFixed(2)} ريال
                                </p>
                              </div>
                              <div>
                                <p className="text-sm font-medium">إجمالي التكاليف المباشرة الشهرية:</p>
                                <p className="text-lg font-bold">
                                  {(formData.unit_direct_cost * formData.monthly_units).toFixed(2)} ريال
                                </p>
                              </div>
                              <div>
                                <p className="text-sm font-medium">نسبة هامش الربح الإجمالية:</p>
                                <p className="text-lg font-bold">
                                  {calculateMonthlyProfit() > 0
                                    ? ((calculateMonthlyProfit() / (calculateSellingPrice() * formData.monthly_units)) * 100).toFixed(2)
                                    : '0.00'}%
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="marketing">
                  <Card className="mt-6">
                    <CardHeader>
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <Settings className="h-5 w-5 text-primary" />
                        <CardTitle>توزيع القمع التسويقي</CardTitle>
                      </div>
                      <CardDescription>
                        تحديد توزيع ميزانية التسويق على مراحل القمع التسويقي المختلفة
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <Label htmlFor="tofu_percentage">أعلى القمع (TOFU) - زيادة الوعي وجذب العملاء المحتملين</Label>
                              <span>{formData.tofu_percentage}%</span>
                            </div>
                            <Input
                              id="tofu_percentage"
                              type="range"
                              min="0"
                              max="100"
                              value={formData.tofu_percentage}
                              className="h-2 cursor-pointer"
                              onChange={(e) => updateFunnelPercentage('tofu', parseInt(e.target.value))}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <Label htmlFor="mofu_percentage">منتصف القمع (MOFU) - تنمية العلاقة مع العملاء المحتملين وتثقيفهم</Label>
                              <span>{formData.mofu_percentage}%</span>
                            </div>
                            <Input
                              id="mofu_percentage"
                              type="range"
                              min="0"
                              max="100"
                              value={formData.mofu_percentage}
                              className="h-2 cursor-pointer"
                              onChange={(e) => updateFunnelPercentage('mofu', parseInt(e.target.value))}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <Label htmlFor="bofu_percentage">أسفل القمع (BOFU) - تحويل العملاء المحتملين إلى عملاء فعليين</Label>
                              <span>{formData.bofu_percentage}%</span>
                            </div>
                            <Input
                              id="bofu_percentage"
                              type="range"
                              min="0"
                              max="100"
                              value={formData.bofu_percentage}
                              className="h-2 cursor-pointer"
                              onChange={(e) => updateFunnelPercentage('bofu', parseInt(e.target.value))}
                            />
                          </div>
                        </div>

                        <div className="p-4 border rounded-md bg-muted/20">
                          <h3 className="font-semibold mb-2">توزيع القمع التسويقي</h3>
                          <div className="space-y-1">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center">
                                <div className="w-4 h-4 bg-primary rounded-sm ml-2"></div>
                                <span>أعلى القمع (TOFU)</span>
                              </div>
                              <span className="font-medium">{formData.tofu_percentage}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                              <div className="bg-primary h-2 rounded-full" style={{width: `${formData.tofu_percentage}%`}}></div>
                            </div>
                          </div>
                          
                          <div className="space-y-1 mt-4">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center">
                                <div className="w-4 h-4 bg-secondary rounded-sm ml-2"></div>
                                <span>منتصف القمع (MOFU)</span>
                              </div>
                              <span className="font-medium">{formData.mofu_percentage}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                              <div className="bg-secondary h-2 rounded-full" style={{width: `${formData.mofu_percentage}%`}}></div>
                            </div>
                          </div>
                          
                          <div className="space-y-1 mt-4">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center">
                                <div className="w-4 h-4 bg-accent rounded-sm ml-2"></div>
                                <span>أسفل القمع (BOFU)</span>
                              </div>
                              <span className="font-medium">{formData.bofu_percentage}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                              <div className="bg-accent h-2 rounded-full" style={{width: `${formData.bofu_percentage}%`}}></div>
                            </div>
                          </div>
                          
                          <div className="mt-4 pt-4 border-t">
                            <p className="text-sm text-muted-foreground">
                              يساعدك توزيع القمع التسويقي في تخصيص الميزانية والجهود التسويقية لكل مرحلة من مراحل رحلة العميل بشكل فعال.
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              <Card className="mt-6">
                <CardFooter className="flex justify-end pt-6">
                  <Button onClick={handleSave} disabled={saving} className="bg-primary text-white">
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white ml-2"></div>
                        جاري الحفظ...
                      </>
                    ) : (
                      'حفظ المعلمات الحسابية'
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TooltipProvider>
          )}
        </>
      )}
    </div>
  );
};

export default Parameters;
