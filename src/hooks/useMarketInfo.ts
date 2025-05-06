
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface MarketInfo {
  id: string;
  business_id: string;
  target_market: string | null;
  competitors: string | null;
  market_size: number | null;
  market_share: number | null;
  created_at: string;
  updated_at: string;
}

interface UseMarketInfoProps {
  businessId: string;
}

export const useMarketInfo = ({ businessId }: UseMarketInfoProps) => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [marketInfo, setMarketInfo] = useState<MarketInfo | null>(null);
  const [formData, setFormData] = useState({
    target_market: '',
    competitors: '',
    market_size: 0,
    market_share: 0,
  });

  useEffect(() => {
    const fetchMarketInfo = async () => {
      if (!businessId) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('market_info')
          .select('*')
          .eq('business_id', businessId)
          .maybeSingle();

        if (error) {
          throw error;
        }

        setMarketInfo(data);
        if (data) {
          setFormData({
            target_market: data.target_market || '',
            competitors: data.competitors || '',
            market_size: data.market_size || 0,
            market_share: data.market_share || 0,
          });
        } else {
          setFormData({
            target_market: '',
            competitors: '',
            market_size: 0,
            market_share: 0,
          });
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات السوق: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchMarketInfo();
  }, [businessId]);

  const handleSave = async () => {
    if (!businessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      if (marketInfo) {
        // تحديث البيانات الموجودة
        const { error } = await supabase
          .from('market_info')
          .update({
            target_market: formData.target_market,
            competitors: formData.competitors,
            market_size: formData.market_size,
            market_share: formData.market_share,
          })
          .eq('id', marketInfo.id);

        if (error) {
          throw error;
        }

        toast.success('تم تحديث بيانات السوق بنجاح');
      } else {
        // إنشاء بيانات جديدة
        const { data, error } = await supabase
          .from('market_info')
          .insert({
            business_id: businessId,
            target_market: formData.target_market,
            competitors: formData.competitors,
            market_size: formData.market_size,
            market_share: formData.market_share,
          })
          .select();

        if (error) {
          throw error;
        }

        setMarketInfo(data[0]);
        toast.success('تم حفظ بيانات السوق بنجاح');
      }
    } catch (error: any) {
      toast.error(`خطأ في حفظ بيانات السوق: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const updateFormField = (field: string, value: string | number) => {
    setFormData(prevData => ({ ...prevData, [field]: value }));
  };

  return {
    loading,
    saving,
    formData,
    updateFormField,
    handleSave
  };
};
