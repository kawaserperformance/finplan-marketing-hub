
import { useState, useEffect } from 'react';
import { toast } from "sonner";
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import BusinessSelector from '@/components/Marketing/BusinessSelector';
import MarketingBudget from '@/components/Marketing/MarketingBudget';
import MarketingChannels from '@/components/Marketing/MarketingChannels';
import MarketingCostsList from '@/components/Marketing/MarketingCostsList';
import MarketingCostDialog from '@/components/Marketing/MarketingCostDialog';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FunnelDistributionChart } from '@/components/Marketing/FunnelDistributionChart';
import { Info } from "lucide-react";

const Marketing = () => {
  const { user } = useAuth();
  
  // بيانات الأعمال التجارية
  const [businesses, setBusinesses] = useState<{id: string, name: string}[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  
  // استراتيجية التسويق
  const [strategy, setStrategy] = useState<{
    id?: string;
    budget: number;
    ad_cost_percentage: number;
    channels: string[];
  }>({
    budget: 0,
    ad_cost_percentage: 0,
    channels: [],
  });
  
  // تكاليف التسويق
  const [marketingCosts, setMarketingCosts] = useState<any[]>([]);
  const [costDialogOpen, setCostDialogOpen] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [currentCost, setCurrentCost] = useState<any>({
    name: '',
    category: 'اكتساب',
    description: '',
    cost: 0
  });
  
  // معلمات القمع التسويقي
  const [tofuPercentage, setTofuPercentage] = useState<number>(40);
  const [mofuPercentage, setMofuPercentage] = useState<number>(30);
  const [bofuPercentage, setBofoPercentage] = useState<number>(30);

  // جلب قائمة الأعمال التجارية عند تحميل الصفحة
  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        if (!user?.id) return;

        const { data, error } = await supabase
          .from('business_info')
          .select('id, name')
          .eq('user_id', user.id);

        if (error) throw error;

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

  // جلب استراتيجية التسويق ومعلمات القمع عند اختيار نشاط تجاري
  useEffect(() => {
    const fetchMarketingData = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        // جلب استراتيجية التسويق
        const { data: strategyData, error: strategyError } = await supabase
          .from('marketing_strategy')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .maybeSingle();

        if (strategyError) throw strategyError;

        if (strategyData) {
          setStrategy({
            id: strategyData.id,
            budget: strategyData.budget || 0,
            ad_cost_percentage: strategyData.ad_cost_percentage || 0,
            channels: strategyData.channels || [],
          });
        } else {
          setStrategy({
            budget: 0,
            ad_cost_percentage: 0,
            channels: [],
          });
        }

        // جلب تكاليف التسويق
        const { data: costsData, error: costsError } = await supabase
          .from('marketing_costs')
          .select('*')
          .eq('business_id', selectedBusinessId);

        if (costsError) throw costsError;
        
        setMarketingCosts(costsData || []);

        // جلب معلمات القمع التسويقي
        const { data: paramsData, error: paramsError } = await supabase
          .from('business_parameters')
          .select('tofu_percentage, mofu_percentage, bofu_percentage')
          .eq('business_id', selectedBusinessId)
          .maybeSingle();

        if (paramsError) throw paramsError;

        if (paramsData) {
          setTofuPercentage(paramsData.tofu_percentage || 40);
          setMofuPercentage(paramsData.mofu_percentage || 30);
          setBofoPercentage(paramsData.bofu_percentage || 30);
        }
        
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات التسويق: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchMarketingData();
  }, [selectedBusinessId]);

  // تغيير النشاط التجاري المحدد
  const handleBusinessChange = (businessId: string) => {
    setSelectedBusinessId(businessId);
  };

  // تحديث استراتيجية التسويق
  const handleStrategyChange = (key: string, value: any) => {
    setStrategy(prev => ({ ...prev, [key]: value }));
  };

  // تغيير القنوات التسويقية
  const handleChannelToggle = (channelId: string) => {
    setStrategy(prev => {
      const channels = [...prev.channels];
      if (channels.includes(channelId)) {
        return { ...prev, channels: channels.filter(id => id !== channelId) };
      } else {
        return { ...prev, channels: [...channels, channelId] };
      }
    });
  };

  // حفظ استراتيجية التسويق
  const handleSaveStrategy = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      const strategyData = {
        business_id: selectedBusinessId,
        budget: strategy.budget,
        ad_cost_percentage: strategy.ad_cost_percentage,
        channels: strategy.channels,
      };

      if (strategy.id) {
        // تحديث الاستراتيجية الموجودة
        const { error } = await supabase
          .from('marketing_strategy')
          .update(strategyData)
          .eq('id', strategy.id);

        if (error) throw error;
        
        toast.success('تم تحديث استراتيجية التسويق بنجاح');
      } else {
        // إنشاء استراتيجية جديدة
        const { data, error } = await supabase
          .from('marketing_strategy')
          .insert(strategyData)
          .select();

        if (error) throw error;
        
        if (data && data.length > 0) {
          setStrategy(prev => ({ ...prev, id: data[0].id }));
        }
        
        toast.success('تم حفظ استراتيجية التسويق بنجاح');
      }
    } catch (error: any) {
      toast.error(`خطأ في حفظ استراتيجية التسويق: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  // فتح نافذة إضافة تكلفة تسويقية
  const handleAddCost = () => {
    setCurrentCost({
      name: '',
      category: 'اكتساب',
      description: '',
      cost: 0,
    });
    setIsEditing(false);
    setCostDialogOpen(true);
  };

  // فتح نافذة تعديل تكلفة تسويقية
  const handleEditCost = (cost: any) => {
    setCurrentCost(cost);
    setIsEditing(true);
    setCostDialogOpen(true);
  };

  // تغيير بيانات التكلفة التسويقية
  const handleCostDataChange = (data: Partial<any>) => {
    setCurrentCost(prev => ({ ...prev, ...data }));
  };

  // حفظ تكلفة تسويقية جديدة
  const handleAddCostSubmit = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    try {
      const { error } = await supabase
        .from('marketing_costs')
        .insert({
          business_id: selectedBusinessId,
          name: currentCost.name,
          category: currentCost.category,
          description: currentCost.description,
          cost: currentCost.cost,
        });

      if (error) throw error;
      
      // تحديث قائمة التكاليف
      const { data, error: fetchError } = await supabase
        .from('marketing_costs')
        .select('*')
        .eq('business_id', selectedBusinessId);

      if (fetchError) throw fetchError;
      
      setMarketingCosts(data || []);
      setCostDialogOpen(false);
      toast.success('تمت إضافة التكلفة التسويقية بنجاح');
    } catch (error: any) {
      toast.error(`خطأ في إضافة التكلفة التسويقية: ${error.message}`);
    }
  };

  // تحديث تكلفة تسويقية
  const handleUpdateCostSubmit = async () => {
    try {
      const { error } = await supabase
        .from('marketing_costs')
        .update({
          name: currentCost.name,
          category: currentCost.category,
          description: currentCost.description,
          cost: currentCost.cost,
        })
        .eq('id', currentCost.id);

      if (error) throw error;
      
      // تحديث قائمة التكاليف
      const { data, error: fetchError } = await supabase
        .from('marketing_costs')
        .select('*')
        .eq('business_id', selectedBusinessId);

      if (fetchError) throw fetchError;
      
      setMarketingCosts(data || []);
      setCostDialogOpen(false);
      toast.success('تم تحديث التكلفة التسويقية بنجاح');
    } catch (error: any) {
      toast.error(`خطأ في تحديث التكلفة التسويقية: ${error.message}`);
    }
  };

  // حذف تكلفة تسويقية
  const handleDeleteCost = async (costId: string) => {
    try {
      const { error } = await supabase
        .from('marketing_costs')
        .delete()
        .eq('id', costId);

      if (error) throw error;
      
      // تحديث قائمة التكاليف
      setMarketingCosts(prev => prev.filter(cost => cost.id !== costId));
      toast.success('تم حذف التكلفة التسويقية بنجاح');
    } catch (error: any) {
      toast.error(`خطأ في حذف التكلفة التسويقية: ${error.message}`);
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
        <h1 className="text-3xl font-bold">استراتيجية التسويق</h1>
        <p className="text-muted-foreground mt-2">إدارة استراتيجية التسويق للنشاط التجاري</p>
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
          <BusinessSelector 
            businesses={businesses} 
            selectedBusinessId={selectedBusinessId}
            onBusinessChange={handleBusinessChange}
          />

          {loading ? (
            <div className="flex justify-center py-6">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              <MarketingBudget
                budget={strategy.budget}
                adCostPercentage={strategy.ad_cost_percentage}
                onBudgetChange={(value) => handleStrategyChange('budget', value)}
                onAdCostPercentageChange={(value) => handleStrategyChange('ad_cost_percentage', value)}
              />

              <MarketingChannels
                selectedChannels={strategy.channels}
                onChannelToggle={handleChannelToggle}
              />
            </div>
          )}
          
          <FunnelDistributionChart 
            tofuPercentage={tofuPercentage} 
            mofuPercentage={mofuPercentage} 
            bofuPercentage={bofuPercentage} 
          />

          <MarketingCostsList 
            costs={marketingCosts}
            onAddCost={handleAddCost}
            onEditCost={handleEditCost}
            onDeleteCost={handleDeleteCost}
            tofuPercentage={tofuPercentage}
            mofuPercentage={mofuPercentage}
            bofuPercentage={bofuPercentage}
          />

          <MarketingCostDialog
            open={costDialogOpen}
            onOpenChange={setCostDialogOpen}
            onAddCost={handleAddCostSubmit}
            onUpdateCost={handleUpdateCostSubmit}
            costData={currentCost}
            onCostDataChange={handleCostDataChange}
            isEditing={isEditing}
          />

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
    </div>
  );
};

export default Marketing;
