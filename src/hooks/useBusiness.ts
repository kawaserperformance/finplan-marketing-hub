
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";

interface Business {
  id: string;
  name: string;
}

export const useBusiness = (userId: string | undefined) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');

  // جلب قائمة الأعمال التجارية
  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        if (!userId) return;

        const { data, error } = await supabase
          .from('business_info')
          .select('id, name')
          .eq('user_id', userId);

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
  }, [userId]);

  return {
    businesses,
    selectedBusinessId,
    setSelectedBusinessId,
    loading
  };
};
