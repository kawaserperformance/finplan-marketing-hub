
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { 
  fetchBusinesses, 
  addBusiness as apiAddBusiness, 
  updateBusiness as apiUpdateBusiness, 
  deleteBusiness as apiDeleteBusiness,
  Business,
  LegalStructure
} from '@/services/businessesService';

interface BusinessesContextType {
  businesses: Business[];
  loading: boolean;
  error: string | null;
  selectedBusinessId: string;
  setSelectedBusinessId: (id: string) => void;
  fetchBusinesses: () => Promise<void>;
  addBusiness: (business: Omit<Business, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => Promise<string | null>;
  updateBusiness: (id: string, business: Partial<Business>) => Promise<boolean>;
  deleteBusiness: (id: string) => Promise<boolean>;
}

const BusinessesContext = createContext<BusinessesContextType | undefined>(undefined);

export function BusinessesProvider({ children }: { children: ReactNode }) {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');

  const loadBusinesses = async () => {
    setLoading(true);
    const { businesses: fetchedBusinesses, error: fetchError } = await fetchBusinesses();
    setBusinesses(fetchedBusinesses);
    setError(fetchError);

    // تعيين النشاط التجاري الافتراضي إذا كان هناك نشاط متاح
    if (fetchedBusinesses.length > 0 && !selectedBusinessId) {
      setSelectedBusinessId(fetchedBusinesses[0].id);
    }

    setLoading(false);
  };

  // دالة للإضافة مع تحديث الحالة المحلية
  const addBusiness = async (business: Omit<Business, 'id' | 'user_id' | 'created_at' | 'updated_at'>): Promise<string | null> => {
    const { id, error: addError } = await apiAddBusiness(business);
    
    if (id) {
      // جلب البيانات المحدثة من قاعدة البيانات
      await loadBusinesses();
      return id;
    }
    
    return null;
  };

  // دالة للتحديث مع تحديث الحالة المحلية
  const updateBusiness = async (id: string, business: Partial<Business>): Promise<boolean> => {
    const { success } = await apiUpdateBusiness(id, business);
    
    if (success) {
      // تحديث البيانات محلياً بدون الحاجة لإعادة تحميل كل البيانات
      setBusinesses(prevBusinesses =>
        prevBusinesses.map(b => (b.id === id ? { ...b, ...business } : b))
      );
      return true;
    }
    
    return false;
  };

  // دالة للحذف مع تحديث الحالة المحلية
  const deleteBusiness = async (id: string): Promise<boolean> => {
    const { success } = await apiDeleteBusiness(id);
    
    if (success) {
      // تحديث القائمة المحلية
      setBusinesses(prevBusinesses => prevBusinesses.filter(b => b.id !== id));
      
      // إذا كان النشاط المحذوف هو المحدد حالياً، اختر آخر
      if (selectedBusinessId === id) {
        const newBusiness = businesses.find(b => b.id !== id);
        setSelectedBusinessId(newBusiness ? newBusiness.id : '');
      }
      
      return true;
    }
    
    return false;
  };

  // تحميل البيانات عند تهيئة المكون
  useEffect(() => {
    loadBusinesses();
  }, []);

  return (
    <BusinessesContext.Provider
      value={{
        businesses,
        loading,
        error,
        selectedBusinessId,
        setSelectedBusinessId,
        fetchBusinesses: loadBusinesses,
        addBusiness,
        updateBusiness,
        deleteBusiness,
      }}
    >
      {children}
    </BusinessesContext.Provider>
  );
}

// الدالة المساعدة لاستخدام سياق الأعمال التجارية
export function useBusinesses() {
  const context = useContext(BusinessesContext);
  
  if (context === undefined) {
    throw new Error('useBusinesses must be used within a BusinessesProvider');
  }
  
  return context;
}

// تصدير النوع لإعادة استخدامه في ملفات أخرى
export type { Business, LegalStructure };
