
import { useState, useEffect } from 'react';
import { toast } from "sonner";
import { supabase } from '@/integrations/supabase/client';

export interface BudgetDistribution {
  name: string;
  value: number;
}

export interface MarketingBudgetData {
  id?: string;
  business_id: string;
  total_budget: number;
  distribution: BudgetDistribution[];
}

export const useMarketingBudget = (businessId: string) => {
  const [totalBudget, setTotalBudget] = useState<number>(10000);
  const [distribution, setDistribution] = useState<BudgetDistribution[]>([
    { name: "وسائل التواصل الاجتماعي", value: 30 },
    { name: "إعلانات البحث", value: 25 },
    { name: "تسويق المحتوى", value: 20 },
    { name: "البريد الإلكتروني", value: 15 },
    { name: "التسويق بالعمولة", value: 10 },
  ]);
  
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [budgetId, setBudgetId] = useState<string | null>(null);

  // جلب بيانات ميزانية التسويق للنشاط التجاري المحدد
  useEffect(() => {
    const fetchMarketingBudget = async () => {
      if (!businessId) return;
      
      setLoading(true);
      
      try {
        const { data, error } = await supabase
          .from('marketing_budgets')
          .select('id, total_budget, distribution')
          .eq('business_id', businessId)
          .maybeSingle();
        
        if (error) throw error;
        
        if (data) {
          setBudgetId(data.id);
          setTotalBudget(data.total_budget);
          setDistribution(data.distribution);
        }
      } catch (error: any) {
        console.error('Error fetching marketing budget:', error);
        toast.error(`خطأ في جلب بيانات ميزانية التسويق: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchMarketingBudget();
  }, [businessId]);

  // حفظ بيانات ميزانية التسويق إلى قاعدة البيانات
  const saveMarketingBudget = async () => {
    if (!businessId) return;
    
    setSaving(true);
    
    try {
      if (budgetId) {
        // تحديث البيانات الحالية
        const { error } = await supabase
          .from('marketing_budgets')
          .update({
            total_budget: totalBudget,
            distribution,
            updated_at: new Date().toISOString()
          })
          .eq('id', budgetId);
          
        if (error) throw error;
        
        toast.success('تم تحديث بيانات ميزانية التسويق بنجاح');
      } else {
        // إنشاء بيانات جديدة
        const { data: newData, error } = await supabase
          .from('marketing_budgets')
          .insert({
            business_id: businessId,
            total_budget: totalBudget,
            distribution
          })
          .select('id')
          .single();
          
        if (error) throw error;
        
        setBudgetId(newData.id);
        toast.success('تم حفظ بيانات ميزانية التسويق بنجاح');
      }
    } catch (error: any) {
      console.error('Error saving marketing budget:', error);
      toast.error(`خطأ في حفظ بيانات ميزانية التسويق: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  return {
    totalBudget,
    setTotalBudget,
    distribution,
    setDistribution,
    loading,
    saving,
    saveMarketingBudget
  };
};
