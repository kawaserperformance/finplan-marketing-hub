
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  PieChart as PieChartIcon, 
  BarChart, 
  TrendingUp, 
  MegaphoneIcon,
  Check,
  Plus,
  Info,
  Facebook,
  Instagram,
  Globe,
  Youtube,
  Search,
  Mail
} from "lucide-react";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { PieChart, Pie, Cell, BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface MarketingStrategyInfo {
  id: string;
  business_id: string;
  channels: string[] | null;
  budget: number | null;
  ad_cost_percentage: number | null;
  created_at: string;
  updated_at: string;
}

interface MarketingCost {
  id: string;
  business_id: string;
  name: string;
  category: string;
  description: string | null;
  cost: number;
}

const Marketing = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [businesses, setBusinesses] = useState<{id: string, name: string}[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [marketingInfo, setMarketingInfo] = useState<MarketingStrategyInfo | null>(null);
  const [marketingCosts, setMarketingCosts] = useState<MarketingCost[]>([]);
  const [newMarketingCost, setNewMarketingCost] = useState<{
    name: string;
    category: string;
    description: string;
    cost: number;
  }>({
    name: '',
    category: 'اكتساب',
    description: '',
    cost: 0,
  });
  const [editingCost, setEditingCost] = useState<MarketingCost | null>(null);
  const [openDialog, setOpenDialog] = useState(false);

  const [formData, setFormData] = useState({
    budget: 0,
    ad_cost_percentage: 0,
    channels: [] as string[],
    tofu_percentage: 40, // Top of funnel
    mofu_percentage: 30, // Middle of funnel
    bofu_percentage: 30, // Bottom of funnel
  });

  const COLORS = ['#29e45c', '#03062f', '#ffde59', '#c60c0c', '#3e3f5f', '#8884d8'];

  const marketingChannels = [
    { id: 'facebook', label: 'فيسبوك', icon: Facebook },
    { id: 'instagram', label: 'انستغرام', icon: Instagram },
    { id: 'google', label: 'إعلانات جوجل', icon: Search },
    { id: 'youtube', label: 'يوتيوب', icon: Youtube },
    { id: 'email', label: 'التسويق بالبريد الإلكتروني', icon: Mail },
    { id: 'website', label: 'الموقع الإلكتروني', icon: Globe },
  ];

  const funnelStages = [
    { id: 'tofu', name: 'أعلى القمع (TOFU)', description: 'زيادة الوعي وجذب العملاء المحتملين', percentage: formData.tofu_percentage },
    { id: 'mofu', name: 'منتصف القمع (MOFU)', description: 'تنمية العلاقة مع العملاء المحتملين وتثقيفهم', percentage: formData.mofu_percentage },
    { id: 'bofu', name: 'أسفل القمع (BOFU)', description: 'تحويل العملاء المحتملين إلى عملاء فعليين', percentage: formData.bofu_percentage },
  ];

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

  // جلب بيانات استراتيجية التسويق عند اختيار نشاط تجاري
  useEffect(() => {
    const fetchMarketingInfo = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        // جلب استراتيجية التسويق
        const { data, error } = await supabase
          .from('marketing_strategy')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .maybeSingle();

        if (error) {
          throw error;
        }

        setMarketingInfo(data);
        if (data) {
          setFormData({
            ...formData,
            budget: data.budget || 0,
            ad_cost_percentage: data.ad_cost_percentage || 0,
            channels: data.channels || [],
          });
        } else {
          setFormData({
            ...formData,
            budget: 0,
            ad_cost_percentage: 0,
            channels: [],
          });
        }

        // جلب معلمات التسويق (توزيع القمع التسويقي)
        const { data: paramsData, error: paramsError } = await supabase
          .from('business_parameters')
          .select('tofu_percentage, mofu_percentage, bofu_percentage')
          .eq('business_id', selectedBusinessId)
          .maybeSingle();
        
        if (paramsError) {
          throw paramsError;
        }
        
        if (paramsData) {
          setFormData(prev => ({
            ...prev,
            tofu_percentage: paramsData.tofu_percentage || 40,
            mofu_percentage: paramsData.mofu_percentage || 30,
            bofu_percentage: paramsData.bofu_percentage || 30,
          }));
        }
        
        // جلب تكاليف التسويق
        const { data: costsData, error: costsError } = await supabase
          .from('marketing_costs')
          .select('*')
          .eq('business_id', selectedBusinessId);
          
        if (costsError) {
          throw costsError;
        }
        
        setMarketingCosts(costsData || []);
        
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات استراتيجية التسويق: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchMarketingInfo();
  }, [selectedBusinessId]);

  const handleSaveStrategy = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      // حفظ استراتيجية التسويق
      if (marketingInfo) {
        // تحديث البيانات الموجودة
        const { error } = await supabase
          .from('marketing_strategy')
          .update({
            channels: formData.channels,
            budget: formData.budget,
            ad_cost_percentage: formData.ad_cost_percentage,
          })
          .eq('id', marketingInfo.id);

        if (error) {
          throw error;
        }
      } else {
        // إنشاء بيانات جديدة
        const { data, error } = await supabase
          .from('marketing_strategy')
          .insert({
            business_id: selectedBusinessId,
            channels: formData.channels,
            budget: formData.budget,
            ad_cost_percentage: formData.ad_cost_percentage,
          })
          .select();

        if (error) {
          throw error;
        }

        setMarketingInfo(data[0]);
      }
      
      // حفظ معلمات التسويق (توزيع القمع التسويقي)
      const { error: paramsError } = await supabase
        .from('business_parameters')
        .upsert({
          business_id: selectedBusinessId,
          tofu_percentage: formData.tofu_percentage,
          mofu_percentage: formData.mofu_percentage,
          bofu_percentage: formData.bofu_percentage,
        }, {
          onConflict: 'business_id'
        });
      
      if (paramsError) {
        throw paramsError;
      }

      toast.success('تم حفظ استراتيجية التسويق بنجاح');
    } catch (error: any) {
      toast.error(`خطأ في حفظ استراتيجية التسويق: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleAddCost = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    try {
      const { data, error } = await supabase
        .from('marketing_costs')
        .insert({
          business_id: selectedBusinessId,
          name: newMarketingCost.name,
          category: newMarketingCost.category,
          description: newMarketingCost.description,
          cost: newMarketingCost.cost,
        })
        .select();

      if (error) {
        throw error;
      }

      toast.success('تمت إضافة تكلفة التسويق بنجاح');
      setMarketingCosts([...marketingCosts, data[0]]);
      setOpenDialog(false);
      resetCostForm();
    } catch (error: any) {
      toast.error(`خطأ في إضافة تكلفة التسويق: ${error.message}`);
    }
  };

  const handleUpdateCost = async () => {
    if (!editingCost) return;

    try {
      const { error } = await supabase
        .from('marketing_costs')
        .update({
          name: newMarketingCost.name,
          category: newMarketingCost.category,
          description: newMarketingCost.description,
          cost: newMarketingCost.cost,
        })
        .eq('id', editingCost.id);

      if (error) {
        throw error;
      }

      toast.success('تم تحديث تكلفة التسويق بنجاح');
      
      // تحديث التكلفة في القائمة المحلية
      setMarketingCosts(marketingCosts.map(cost => 
        cost.id === editingCost.id ? 
        { 
          ...cost, 
          name: newMarketingCost.name,
          category: newMarketingCost.category,
          description: newMarketingCost.description,
          cost: newMarketingCost.cost,
        } : cost
      ));
      
      setOpenDialog(false);
      setEditingCost(null);
      resetCostForm();
    } catch (error: any) {
      toast.error(`خطأ في تحديث تكلفة التسويق: ${error.message}`);
    }
  };

  const handleDeleteCost = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذه التكلفة؟')) {
      try {
        const { error } = await supabase
          .from('marketing_costs')
          .delete()
          .eq('id', id);

        if (error) {
          throw error;
        }

        toast.success('تم حذف تكلفة التسويق بنجاح');
        setMarketingCosts(marketingCosts.filter(cost => cost.id !== id));
      } catch (error: any) {
        toast.error(`خطأ في حذف تكلفة التسويق: ${error.message}`);
      }
    }
  };

  const openEditCostDialog = (cost: MarketingCost) => {
    setEditingCost(cost);
    setNewMarketingCost({
      name: cost.name,
      category: cost.category,
      description: cost.description || '',
      cost: cost.cost,
    });
    setOpenDialog(true);
  };

  const resetCostForm = () => {
    setNewMarketingCost({
      name: '',
      category: 'اكتساب',
      description: '',
      cost: 0,
    });
  };

  const handleChannelToggle = (channelId: string) => {
    setFormData(prev => {
      const channels = [...prev.channels];
      if (channels.includes(channelId)) {
        return { ...prev, channels: channels.filter(id => id !== channelId) };
      } else {
        return { ...prev, channels: [...channels, channelId] };
      }
    });
  };

  const updateFunnelPercentage = (stage: string, value: number) => {
    // حساب المجموع الحالي بدون المرحلة المحددة
    const currentTotal = funnelStages
      .filter(s => s.id !== stage)
      .reduce((acc, s) => acc + (formData[`${s.id}_percentage` as keyof typeof formData] as number), 0);
    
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
      const otherStages = funnelStages.filter(s => s.id !== stage);
      const perStageAdjustment = remainingPercentage / otherStages.length;
      
      otherStages.forEach(s => {
        setFormData(prev => ({
          ...prev,
          [`${s.id}_percentage`]: (prev[`${s.id}_percentage` as keyof typeof formData] as number) + perStageAdjustment
        } as typeof formData));
      });
    }
  };

  const calculateTotalMarketingCosts = () => {
    return marketingCosts.reduce((acc, cost) => acc + cost.cost, 0);
  };

  const calculateFunnelBudget = (percentage: number) => {
    return (formData.budget * percentage) / 100;
  };
  
  const getCostsForCategory = (category: string) => {
    return marketingCosts.filter(cost => cost.category.toLowerCase() === category.toLowerCase());
  };
  
  const costsByCategoryData = [
    { name: 'اكتساب (TOFU)', value: getCostsForCategory('اكتساب').reduce((acc, cost) => acc + cost.cost, 0) },
    { name: 'تنمية (MOFU)', value: getCostsForCategory('تنمية').reduce((acc, cost) => acc + cost.cost, 0) },
    { name: 'تحويل (BOFU)', value: getCostsForCategory('تحويل').reduce((acc, cost) => acc + cost.cost, 0) },
    { name: 'أخرى', value: getCostsForCategory('أخرى').reduce((acc, cost) => acc + cost.cost, 0) },
  ];
  
  const funnelDistributionData = [
    { name: 'أعلى القمع (TOFU)', value: formData.tofu_percentage, fill: '#29e45c' },
    { name: 'منتصف القمع (MOFU)', value: formData.mofu_percentage, fill: '#03062f' },
    { name: 'أسفل القمع (BOFU)', value: formData.bofu_percentage, fill: '#ffde59' },
  ];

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
        <h1 className="text-3xl font-bold">استراتيجية التسويق</h1>
        <p className="text-muted-foreground mt-2">تخطيط ميزانية التسويق وتحليل القنوات</p>
      </div>

      {businesses.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>لا يوجد أعمال تجارية</CardTitle>
            <CardDescription>
              لا يمكنك إضافة استراتيجية تسويق حتى تقوم بإنشاء نشاط تجاري أولاً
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
                اختر النشاط التجاري لعرض وإدارة استراتيجية التسويق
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
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <MegaphoneIcon className="h-5 w-5 text-primary" />
                      <CardTitle>ميزانية التسويق</CardTitle>
                    </div>
                    <CardDescription>
                      حدد ميزانية التسويق الشهرية ونسبة تكلفة الإعلان
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="budget">ميزانية التسويق الشهرية (بالريال)</Label>
                        <Input
                          id="budget"
                          type="number"
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: parseFloat(e.target.value) || 0 })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ad_cost_percentage">نسبة تكلفة الإعلان من المبيعات (%)</Label>
                        <Input
                          id="ad_cost_percentage"
                          type="number"
                          min="0"
                          max="100"
                          value={formData.ad_cost_percentage}
                          onChange={(e) => {
                            const value = parseFloat(e.target.value);
                            setFormData({ ...formData, ad_cost_percentage: value > 100 ? 100 : value < 0 ? 0 : value || 0 });
                          }}
                        />
                      </div>

                      <Separator className="my-4" />
                      
                      <div>
                        <h3 className="text-md font-semibold mb-2">توزيع القمع التسويقي</h3>
                        <p className="text-sm text-muted-foreground mb-4">توزيع الميزانية على مراحل القمع التسويقي المختلفة</p>
                        
                        <div className="space-y-4">
                          {funnelStages.map(stage => (
                            <div key={stage.id} className="space-y-2">
                              <div className="flex justify-between">
                                <Label htmlFor={stage.id}>{stage.name}</Label>
                                <span>{stage.percentage}%</span>
                              </div>
                              <Input
                                id={stage.id}
                                type="range"
                                min="0"
                                max="100"
                                value={stage.percentage}
                                className="h-2 cursor-pointer"
                                onChange={(e) => updateFunnelPercentage(stage.id, parseInt(e.target.value))}
                              />
                              <div className="flex justify-between text-xs text-muted-foreground">
                                <span>{stage.description}</span>
                                <span>{calculateFunnelBudget(stage.percentage).toLocaleString()} ريال</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      <CardTitle>القنوات التسويقية</CardTitle>
                    </div>
                    <CardDescription>
                      اختر القنوات التسويقية التي ستستخدمها في حملتك الإعلانية
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {marketingChannels.map(channel => (
                        <div key={channel.id} className="flex items-center space-x-2 space-x-reverse">
                          <Checkbox
                            id={`channel-${channel.id}`}
                            checked={formData.channels.includes(channel.id)}
                            onCheckedChange={() => handleChannelToggle(channel.id)}
                          />
                          <Label
                            htmlFor={`channel-${channel.id}`}
                            className="flex items-center text-sm font-medium leading-none cursor-pointer"
                          >
                            <channel.icon className="h-4 w-4 ml-2 text-muted-foreground" />
                            {channel.label}
                          </Label>
                        </div>
                      ))}
                    </div>

                    {formData.channels.length > 0 && (
                      <div className="mt-6 p-4 border rounded-md bg-muted/20">
                        <h3 className="font-semibold mb-2">القنوات المختارة</h3>
                        <div className="flex flex-wrap gap-2">
                          {formData.channels.map(channelId => {
                            const channel = marketingChannels.find(c => c.id === channelId);
                            return channel ? (
                              <div key={channelId} className="bg-primary/10 text-primary rounded-full px-3 py-1 text-sm flex items-center">
                                <channel.icon className="h-3 w-3 ml-1" />
                                {channel.label}
                              </div>
                            ) : null;
                          })}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <BarChart className="h-5 w-5 text-primary" />
                      <CardTitle>تكاليف التسويق</CardTitle>
                    </div>
                    <Button onClick={() => { resetCostForm(); setOpenDialog(true); setEditingCost(null); }} size="sm">
                      <Plus className="ml-2 h-4 w-4" /> إضافة تكلفة
                    </Button>
                  </div>
                  <CardDescription>
                    إدارة تكاليف التسويق المختلفة وتوزيعها على مراحل القمع التسويقي
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {marketingCosts.length === 0 ? (
                    <div className="text-center py-8">
                      <Info className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
                      <p className="mt-2 text-muted-foreground">لا توجد تكاليف تسويقية بعد</p>
                      <Button 
                        onClick={() => { resetCostForm(); setOpenDialog(true); setEditingCost(null); }}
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
                            {marketingCosts.map((cost) => (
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
                                    <Button variant="ghost" size="sm" onClick={() => openEditCostDialog(cost)}>
                                      تعديل
                                    </Button>
                                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => handleDeleteCost(cost.id)}>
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
                              <ReBarChart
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
                              </ReBarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>{editingCost ? 'تعديل تكلفة تسويقية' : 'إضافة تكلفة تسويقية جديدة'}</DialogTitle>
                    <DialogDescription>
                      {editingCost ? 'تعديل معلومات التكلفة التسويقية' : 'أدخل تفاصيل التكلفة التسويقية الجديدة'}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">الاسم</Label>
                      <Input
                        id="name"
                        value={newMarketingCost.name}
                        onChange={(e) => setNewMarketingCost({ ...newMarketingCost, name: e.target.value })}
                        placeholder="اسم التكلفة التسويقية"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">الفئة</Label>
                      <select
                        id="category"
                        value={newMarketingCost.category}
                        onChange={(e) => setNewMarketingCost({ ...newMarketingCost, category: e.target.value })}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="اكتساب">اكتساب (TOFU)</option>
                        <option value="تنمية">تنمية (MOFU)</option>
                        <option value="تحويل">تحويل (BOFU)</option>
                        <option value="أخرى">أخرى</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cost">التكلفة (ريال)</Label>
                      <Input
                        id="cost"
                        type="number"
                        value={newMarketingCost.cost}
                        onChange={(e) => setNewMarketingCost({ ...newMarketingCost, cost: parseFloat(e.target.value) || 0 })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">الوصف</Label>
                      <Input
                        id="description"
                        value={newMarketingCost.description}
                        onChange={(e) => setNewMarketingCost({ ...newMarketingCost, description: e.target.value })}
                        placeholder="وصف التكلفة التسويقية"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setOpenDialog(false)}>إلغاء</Button>
                    <Button onClick={editingCost ? handleUpdateCost : handleAddCost} className="bg-primary text-white">
                      {editingCost ? 'تحديث' : 'إضافة'}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Card>
                <CardFooter className="flex justify-end pt-6">
                  <Button onClick={handleSaveStrategy} disabled={saving} className="bg-primary text-white">
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white ml-2"></div>
                        جاري الحفظ...
                      </>
                    ) : (
                      'حفظ استراتيجية التسويق'
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Marketing;
