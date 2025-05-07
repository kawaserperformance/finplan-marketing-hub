
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface MarketSegment {
  id: string;
  name: string;
  value: number;
  color: string;
  description?: string;
  type: 'demographic' | 'geographic' | 'behavioral' | 'psychographic';
}

interface UseMarketSegmentsProps {
  businessId: string;
}

export const useMarketSegments = ({ businessId }: UseMarketSegmentsProps) => {
  const [segments, setSegments] = useState<MarketSegment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);

  // Default segments by type
  const defaultSegments = {
    demographic: [
      { id: 'd1', name: 'الشباب (18-30)', value: 35, color: '#29e45c', description: 'هذه الفئة تتميز بالإقبال على المنتجات التقنية والاهتمام بالتجارب الجديدة', type: 'demographic' },
      { id: 'd2', name: 'البالغين (31-50)', value: 45, color: '#03062f', description: 'هذه الفئة تركز على القيمة والجودة وتتخذ قرارات شراء مدروسة', type: 'demographic' },
      { id: 'd3', name: 'كبار السن (51+)', value: 20, color: '#ffde59', description: 'هذه الفئة تقدر خدمة العملاء والراحة وتفضل المنتجات التقليدية', type: 'demographic' }
    ],
    geographic: [
      { id: 'g1', name: 'المدن الكبرى', value: 55, color: '#0ea5e9', description: 'المناطق الحضرية ذات الكثافة السكانية العالية', type: 'geographic' },
      { id: 'g2', name: 'المدن المتوسطة', value: 30, color: '#6366f1', description: 'المدن ذات الحجم المتوسط والنمو المستقر', type: 'geographic' },
      { id: 'g3', name: 'المناطق الريفية', value: 15, color: '#84cc16', description: 'المناطق ذات الكثافة السكانية المنخفضة', type: 'geographic' }
    ],
    behavioral: [
      { id: 'b1', name: 'المشترين المنتظمين', value: 25, color: '#f97316', description: 'عملاء يشترون بشكل متكرر ومنتظم', type: 'behavioral' },
      { id: 'b2', name: 'المشترين العرضيين', value: 40, color: '#ec4899', description: 'عملاء يشترون بشكل غير منتظم أو عند الحاجة فقط', type: 'behavioral' },
      { id: 'b3', name: 'المشترين الجدد', value: 35, color: '#8b5cf6', description: 'عملاء جدد لم يسبق لهم الشراء من قبل', type: 'behavioral' }
    ],
    psychographic: [
      { id: 'p1', name: 'المهتمين بالابتكار', value: 30, color: '#14b8a6', description: 'عملاء يبحثون عن أحدث المنتجات والابتكارات', type: 'psychographic' },
      { id: 'p2', name: 'الباحثين عن القيمة', value: 45, color: '#eab308', description: 'عملاء يركزون على القيمة مقابل المال', type: 'psychographic' },
      { id: 'p3', name: 'المهتمين بالجودة', value: 25, color: '#f43f5e', description: 'عملاء يفضلون الجودة العالية بغض النظر عن السعر', type: 'psychographic' }
    ]
  } as Record<string, MarketSegment[]>;

  useEffect(() => {
    const fetchSegments = async () => {
      if (!businessId) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('market_info')
          .select('market_segments')
          .eq('business_id', businessId)
          .single();

        if (error) {
          console.error('Error fetching market segments:', error);
          return;
        }

        // Parse segments if they exist
        if (data && data.market_segments) {
          try {
            const parsedData = JSON.parse(data.market_segments);
            if (Array.isArray(parsedData)) {
              setSegments(parsedData);
            } else {
              // Handle the case where the data is stored as an object by type
              const allSegments = Object.values(parsedData).flat();
              setSegments(allSegments);
            }
          } catch (e) {
            console.error('Error parsing market segments:', e);
            setSegments([]);
          }
        } else {
          // Use default segments if none exist
          const initialSegments = Object.values(defaultSegments).flat();
          setSegments(initialSegments);
        }
      } catch (error) {
        console.error('Error in segment fetching:', error);
      } finally {
        setLoading(false);
      }
    };

    if (businessId) {
      fetchSegments();
    }
  }, [businessId]);

  const saveSegment = async (segment: MarketSegment) => {
    if (!businessId) {
      toast.error('يجب اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      // Find existing segment or add new one
      let updatedSegments = [...segments];
      const existingIndex = segments.findIndex(s => s.id === segment.id);
      
      if (existingIndex >= 0) {
        updatedSegments[existingIndex] = segment;
      } else {
        // Generate ID if new
        const newSegment = segment.id ? segment : {
          ...segment,
          id: `${segment.type[0]}${Math.random().toString(36).substring(2, 7)}`
        };
        updatedSegments.push(newSegment);
      }

      // Update database
      const { error } = await supabase
        .from('market_info')
        .update({
          market_segments: JSON.stringify(updatedSegments)
        })
        .eq('business_id', businessId);

      if (error) {
        throw error;
      }

      setSegments(updatedSegments);
      toast.success('تم حفظ بيانات الشريحة بنجاح');
      
      return true;
    } catch (error: any) {
      toast.error(`خطأ في حفظ بيانات الشريحة: ${error.message}`);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const deleteSegment = async (id: string) => {
    if (!businessId) {
      toast.error('يجب اختيار نشاط تجاري أولاً');
      return false;
    }

    setSaving(true);
    try {
      const updatedSegments = segments.filter(s => s.id !== id);

      // Update database
      const { error } = await supabase
        .from('market_info')
        .update({
          market_segments: JSON.stringify(updatedSegments)
        })
        .eq('business_id', businessId);

      if (error) {
        throw error;
      }

      setSegments(updatedSegments);
      toast.success('تم حذف الشريحة بنجاح');
      return true;
    } catch (error: any) {
      toast.error(`خطأ في حذف الشريحة: ${error.message}`);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const getSegmentsByType = (type: string): MarketSegment[] => {
    const filteredSegments = segments.filter(segment => segment.type === type);
    return filteredSegments.length > 0 ? filteredSegments : (defaultSegments[type] || []);
  };

  return {
    segments,
    loading,
    saving,
    saveSegment,
    deleteSegment,
    getSegmentsByType
  };
};
