
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";
import { useAuth } from './AuthContext';
import { Business } from '@/types/business';

// Interface for the break_even_analysis table from Supabase
interface BreakEvenAnalysis {
  id: string;
  business_id: string;
  fixed_costs: number;
  unit_price: number;
  unit_variable_cost: number;
  monthly_sales: number;
  created_at?: string;
  updated_at?: string;
}

interface BreakEvenData {
  fixedCosts: number;
  unitPrice: number;
  unitVariableCost: number;
  monthlySales: number;
}

interface BreakEvenContextType {
  businesses: Business[];
  selectedBusinessId: string;
  setSelectedBusinessId: (id: string) => void;
  breakEvenData: BreakEvenData;
  setBreakEvenData: React.Dispatch<React.SetStateAction<BreakEvenData>>;
  loading: boolean;
  saving: boolean;
  saveBreakEvenData: () => Promise<void>;
  breakEvenPoint: number;
  breakEvenRevenue: number;
  contributionMargin: number;
  contributionMarginRatio: number;
}

const defaultBreakEvenData: BreakEvenData = {
  fixedCosts: 10000,
  unitPrice: 100,
  unitVariableCost: 40,
  monthlySales: 500
};

const BreakEvenContext = createContext<BreakEvenContextType | undefined>(undefined);

export const BreakEvenProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [breakEvenData, setBreakEvenData] = useState<BreakEvenData>(defaultBreakEvenData);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);

  // حساب نقطة التعادل
  const breakEvenPoint = Math.ceil(
    breakEvenData.fixedCosts / (breakEvenData.unitPrice - breakEvenData.unitVariableCost)
  );

  // حساب إيرادات نقطة التعادل
  const breakEvenRevenue = breakEvenPoint * breakEvenData.unitPrice;

  // حساب هامش المساهمة
  const contributionMargin = breakEvenData.unitPrice - breakEvenData.unitVariableCost;
  
  // نسبة هامش المساهمة
  const contributionMarginRatio = contributionMargin / breakEvenData.unitPrice * 100;

  // جلب قائمة الأعمال التجارية
  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        if (!user?.id) return;

        const { data, error } = await supabase
          .from('business_info')
          .select('*')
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

  // جلب بيانات نقطة التعادل عند اختيار نشاط تجاري
  useEffect(() => {
    const fetchBreakEvenData = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        // Use explicit type casting to work with the new table
        const { data, error } = await supabase
          .from('break_even_analysis')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .maybeSingle() as { data: BreakEvenAnalysis | null, error: any };

        if (error) {
          throw error;
        }

        if (data) {
          setBreakEvenData({
            fixedCosts: data.fixed_costs || defaultBreakEvenData.fixedCosts,
            unitPrice: data.unit_price || defaultBreakEvenData.unitPrice,
            unitVariableCost: data.unit_variable_cost || defaultBreakEvenData.unitVariableCost,
            monthlySales: data.monthly_sales || defaultBreakEvenData.monthlySales
          });
        } else {
          setBreakEvenData(defaultBreakEvenData);
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات نقطة التعادل: ${error.message}`);
        setBreakEvenData(defaultBreakEvenData);
      } finally {
        setLoading(false);
      }
    };

    fetchBreakEvenData();
  }, [selectedBusinessId]);

  const saveBreakEvenData = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      // التحقق مما إذا كانت البيانات موجودة بالفعل
      const { data: existingData, error: fetchError } = await supabase
        .from('break_even_analysis')
        .select('id')
        .eq('business_id', selectedBusinessId)
        .maybeSingle() as { data: BreakEvenAnalysis | null, error: any };

      if (fetchError) {
        throw fetchError;
      }

      if (existingData) {
        // تحديث البيانات الموجودة
        const { error } = await supabase
          .from('break_even_analysis')
          .update({
            fixed_costs: breakEvenData.fixedCosts,
            unit_price: breakEvenData.unitPrice,
            unit_variable_cost: breakEvenData.unitVariableCost,
            monthly_sales: breakEvenData.monthlySales,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingData.id) as { error: any };

        if (error) {
          throw error;
        }

        toast.success('تم تحديث بيانات نقطة التعادل بنجاح');
      } else {
        // إنشاء بيانات جديدة
        const { error } = await supabase
          .from('break_even_analysis')
          .insert({
            business_id: selectedBusinessId,
            fixed_costs: breakEvenData.fixedCosts,
            unit_price: breakEvenData.unitPrice,
            unit_variable_cost: breakEvenData.unitVariableCost,
            monthly_sales: breakEvenData.monthlySales
          }) as { error: any };

        if (error) {
          throw error;
        }

        toast.success('تم حفظ بيانات نقطة التعادل بنجاح');
      }
    } catch (error: any) {
      toast.error(`خطأ في حفظ بيانات نقطة التعادل: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <BreakEvenContext.Provider 
      value={{
        businesses,
        selectedBusinessId,
        setSelectedBusinessId,
        breakEvenData,
        setBreakEvenData,
        loading,
        saving,
        saveBreakEvenData,
        breakEvenPoint,
        breakEvenRevenue,
        contributionMargin,
        contributionMarginRatio
      }}
    >
      {children}
    </BreakEvenContext.Provider>
  );
};

export const useBreakEven = () => {
  const context = useContext(BreakEvenContext);
  if (context === undefined) {
    throw new Error('useBreakEven must be used within a BreakEvenProvider');
  }
  return context;
};
