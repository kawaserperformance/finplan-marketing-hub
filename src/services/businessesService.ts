
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";

// تعريف نوع البيانات للهيكل القانوني
export type LegalStructure = "فردية" | "تضامنية" | "ذات مسؤولية محدودة" | "مساهمة" | null;

// تعريف واجهة بيانات النشاط التجاري
export interface Business {
  id: string;
  name: string;
  description?: string | null;
  user_id: string;
  legal_structure?: LegalStructure;
  establishment_date?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

// جلب قائمة الأعمال التجارية للمستخدم الحالي
export const fetchBusinesses = async (): Promise<{ 
  businesses: Business[], 
  error: string | null 
}> => {
  try {
    const { data: user } = await supabase.auth.getUser();
    
    if (user?.user) {
      const { data, error } = await supabase
        .from('business_info')
        .select('*')
        .eq('user_id', user.user.id)
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      
      return { businesses: data || [], error: null };
    }
    
    return { businesses: [], error: null };
  } catch (error: any) {
    console.error('Error fetching businesses:', error);
    toast.error('فشل في استرجاع قائمة الأعمال التجارية');
    return { businesses: [], error: error.message || 'Failed to fetch businesses' };
  }
};

// إضافة نشاط تجاري جديد
export const addBusiness = async (
  business: Omit<Business, 'id' | 'user_id' | 'created_at' | 'updated_at'>
): Promise<{ id: string | null, error: string | null }> => {
  try {
    const { data: user } = await supabase.auth.getUser();
    
    if (!user?.user) {
      throw new Error('User not authenticated');
    }
    
    // التأكد من أن الهيكل القانوني مكتوب بشكل صحيح
    const legalStructure: LegalStructure = business.legal_structure as LegalStructure;
    
    const { data, error } = await supabase
      .from('business_info')
      .insert({
        name: business.name,
        description: business.description,
        legal_structure: legalStructure,
        establishment_date: business.establishment_date,
        user_id: user.user.id
      })
      .select();
      
    if (error) throw error;
    
    if (data && data.length > 0) {
      const newBusiness = data[0] as Business;
      return { id: newBusiness.id, error: null };
    }
    
    return { id: null, error: null };
  } catch (error: any) {
    console.error('Error adding business:', error);
    toast.error('فشل في إضافة النشاط التجاري');
    return { id: null, error: error.message };
  }
};

// تحديث نشاط تجاري
export const updateBusiness = async (
  id: string, 
  business: Partial<Business>
): Promise<{ success: boolean, error: string | null }> => {
  try {
    // التأكد من أن الهيكل القانوني مكتوب بشكل صحيح إذا كان موجوداً
    let updateData: Partial<{
      name?: string;
      description?: string | null;
      legal_structure?: LegalStructure;
      establishment_date?: string | null;
    }> = { ...business };
    
    if (business.legal_structure) {
      updateData.legal_structure = business.legal_structure as LegalStructure;
    }
    
    const { error } = await supabase
      .from('business_info')
      .update(updateData)
      .eq('id', id);
      
    if (error) throw error;
    
    toast.success('تم تحديث النشاط التجاري بنجاح');
    return { success: true, error: null };
  } catch (error: any) {
    console.error('Error updating business:', error);
    toast.error('فشل في تحديث النشاط التجاري');
    return { success: false, error: error.message };
  }
};

// حذف نشاط تجاري
export const deleteBusiness = async (
  id: string
): Promise<{ success: boolean, error: string | null }> => {
  try {
    const { error } = await supabase
      .from('business_info')
      .delete()
      .eq('id', id);
      
    if (error) throw error;
    
    toast.success('تم حذف النشاط التجاري بنجاح');
    return { success: true, error: null };
  } catch (error: any) {
    console.error('Error deleting business:', error);
    toast.error('فشل في حذف النشاط التجاري');
    return { success: false, error: error.message };
  }
};
