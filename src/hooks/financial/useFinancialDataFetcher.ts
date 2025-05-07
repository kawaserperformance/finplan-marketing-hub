
import { useState, useEffect } from 'react';
import { toast } from "sonner";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { FinancialPlanInfo, Product } from '@/components/Financial/types';

export const useFinancialDataFetcher = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [businesses, setBusinesses] = useState<{id: string, name: string}[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [financialInfo, setFinancialInfo] = useState<FinancialPlanInfo | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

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

  return {
    loading,
    businesses,
    selectedBusinessId,
    setSelectedBusinessId,
    financialInfo,
    products,
    setFinancialInfo
  };
};
