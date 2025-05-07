
import { useState, useEffect } from 'react';
import { toast } from "sonner";
import { supabase } from '@/integrations/supabase/client';
import { Competitor, competitorsToJson, jsonToCompetitors } from '@/types/tools';

export interface CompetitorAnalysisData {
  id?: string;
  business_id: string;
  competitors: Competitor[];
}

export const useCompetitorAnalysis = (businessId: string) => {
  const [competitors, setCompetitors] = useState<Competitor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [analysisId, setAnalysisId] = useState<string | null>(null);

  // جلب بيانات تحليل المنافسين للنشاط التجاري المحدد
  useEffect(() => {
    const fetchCompetitorAnalysis = async () => {
      if (!businessId) return;
      
      setLoading(true);
      
      try {
        const { data, error } = await supabase
          .from('competitor_analysis')
          .select('id, data')
          .eq('business_id', businessId)
          .maybeSingle();
        
        if (error) throw error;
        
        if (data) {
          setAnalysisId(data.id);
          setCompetitors(jsonToCompetitors(data.data));
        } else {
          // إذا لم يتم العثور على بيانات، إنشاء بيانات افتراضية
          setCompetitors([
            { 
              id: 1, 
              name: "نشاطي التجاري", 
              pricing: 8, 
              quality: 8, 
              marketing: 7, 
              service: 9, 
              innovation: 7 
            },
            { 
              id: 2, 
              name: "المنافس أ", 
              pricing: 7, 
              quality: 9, 
              marketing: 9, 
              service: 6, 
              innovation: 8 
            },
            { 
              id: 3, 
              name: "المنافس ب", 
              pricing: 9, 
              quality: 6, 
              marketing: 8, 
              service: 7, 
              innovation: 6 
            }
          ]);
        }
      } catch (error: any) {
        console.error('Error fetching competitor analysis:', error);
        toast.error(`خطأ في جلب بيانات تحليل المنافسين: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchCompetitorAnalysis();
  }, [businessId]);

  // حفظ بيانات تحليل المنافسين إلى قاعدة البيانات
  const saveCompetitorAnalysis = async () => {
    if (!businessId) return;
    
    setSaving(true);
    
    try {
      const jsonData = competitorsToJson(competitors);
      
      if (analysisId) {
        // تحديث البيانات الحالية
        const { error } = await supabase
          .from('competitor_analysis')
          .update({
            data: jsonData,
            updated_at: new Date().toISOString()
          })
          .eq('id', analysisId);
          
        if (error) throw error;
        
        toast.success('تم تحديث بيانات تحليل المنافسين بنجاح');
      } else {
        // إنشاء بيانات جديدة
        const { data: newData, error } = await supabase
          .from('competitor_analysis')
          .insert({
            business_id: businessId,
            name: 'تحليل المنافسين',
            data: jsonData
          })
          .select('id')
          .single();
          
        if (error) throw error;
        
        setAnalysisId(newData.id);
        toast.success('تم حفظ بيانات تحليل المنافسين بنجاح');
      }
    } catch (error: any) {
      console.error('Error saving competitor analysis:', error);
      toast.error(`خطأ في حفظ بيانات تحليل المنافسين: ${error.message}`);
      throw error; // Re-throw the error so the component can handle it
    } finally {
      setSaving(false);
    }
  };

  return {
    competitors,
    setCompetitors,
    loading,
    saving,
    saveCompetitorAnalysis
  };
};
