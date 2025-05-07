
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Competitor } from '@/components/Market/CompetitorsMatrix';

interface UseCompetitorsProps {
  businessId: string;
}

export const useCompetitors = ({ businessId }: UseCompetitorsProps) => {
  const [competitors, setCompetitors] = useState<Competitor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);

  useEffect(() => {
    const fetchCompetitors = async () => {
      if (!businessId) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('market_info')
          .select('competitors_data')
          .eq('business_id', businessId)
          .single();

        if (error) {
          console.error('Error fetching competitors:', error);
          return;
        }

        // Parse competitors if they exist
        if (data && data.competitors_data) {
          try {
            setCompetitors(JSON.parse(data.competitors_data));
          } catch (e) {
            console.error('Error parsing competitors data:', e);
            setCompetitors([]);
          }
        }
      } catch (error) {
        console.error('Error in competitors fetching:', error);
      } finally {
        setLoading(false);
      }
    };

    if (businessId) {
      fetchCompetitors();
    }
  }, [businessId]);

  const saveCompetitor = async (competitor: Competitor) => {
    if (!businessId) {
      toast.error('يجب اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      // Find existing competitor or add new one
      let updatedCompetitors = [...competitors];
      const existingIndex = competitors.findIndex(c => c.id === competitor.id);
      
      if (existingIndex >= 0) {
        updatedCompetitors[existingIndex] = competitor;
      } else {
        updatedCompetitors.push(competitor);
      }

      // Update database
      const { error } = await supabase
        .from('market_info')
        .update({
          competitors_data: JSON.stringify(updatedCompetitors)
        })
        .eq('business_id', businessId);

      if (error) {
        throw error;
      }

      setCompetitors(updatedCompetitors);
      toast.success('تم حفظ بيانات المنافس بنجاح');
    } catch (error: any) {
      toast.error(`خطأ في حفظ بيانات المنافس: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const deleteCompetitor = async (id: string) => {
    if (!businessId) {
      toast.error('يجب اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      const updatedCompetitors = competitors.filter(c => c.id !== id);

      // Update database
      const { error } = await supabase
        .from('market_info')
        .update({
          competitors_data: JSON.stringify(updatedCompetitors)
        })
        .eq('business_id', businessId);

      if (error) {
        throw error;
      }

      setCompetitors(updatedCompetitors);
      toast.success('تم حذف المنافس بنجاح');
    } catch (error: any) {
      toast.error(`خطأ في حذف المنافس: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const isYourBusiness = (competitor: Competitor) => {
    // You can customize this logic based on your business identification method
    return competitor.name === 'نشاطك التجاري';
  };

  return {
    competitors,
    loading,
    saving,
    saveCompetitor,
    deleteCompetitor,
    isYourBusiness
  };
};
