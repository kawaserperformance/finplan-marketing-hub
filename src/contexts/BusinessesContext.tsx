
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";

interface Business {
  id: string;
  name: string;
  description: string;
  type: string;
  user_id: string;
}

interface BusinessesContextType {
  businesses: Business[];
  loading: boolean;
  error: string | null;
  selectedBusinessId: string;
  setSelectedBusinessId: (id: string) => void;
  fetchBusinesses: () => Promise<void>;
  addBusiness: (business: Omit<Business, 'id' | 'user_id'>) => Promise<string | null>;
  updateBusiness: (id: string, business: Partial<Business>) => Promise<boolean>;
  deleteBusiness: (id: string) => Promise<boolean>;
}

const BusinessesContext = createContext<BusinessesContextType | undefined>(undefined);

export function BusinessesProvider({ children }: { children: ReactNode }) {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');

  const fetchBusinesses = async () => {
    setLoading(true);
    try {
      const { data: user } = await supabase.auth.getUser();
      
      if (user?.user) {
        const { data, error } = await supabase
          .from('businesses')
          .select('*')
          .eq('user_id', user.user.id)
          .order('created_at', { ascending: false });
          
        if (error) throw error;
        
        setBusinesses(data || []);
        
        // Set default selected business
        if (data && data.length > 0 && !selectedBusinessId) {
          setSelectedBusinessId(data[0].id);
        }
      }
    } catch (error: any) {
      console.error('Error fetching businesses:', error);
      setError(error.message || 'Failed to fetch businesses');
      toast.error('فشل في استرجاع قائمة الأعمال التجارية');
    } finally {
      setLoading(false);
    }
  };

  const addBusiness = async (business: Omit<Business, 'id' | 'user_id'>): Promise<string | null> => {
    try {
      const { data: user } = await supabase.auth.getUser();
      
      if (!user?.user) {
        throw new Error('User not authenticated');
      }
      
      const { data, error } = await supabase
        .from('businesses')
        .insert({
          ...business,
          user_id: user.user.id
        })
        .select();
        
      if (error) throw error;
      
      if (data && data.length > 0) {
        setBusinesses(prevBusinesses => [...prevBusinesses, data[0]]);
        return data[0].id;
      }
      
      return null;
    } catch (error: any) {
      console.error('Error adding business:', error);
      toast.error('فشل في إضافة النشاط التجاري');
      return null;
    }
  };

  const updateBusiness = async (id: string, business: Partial<Business>): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('businesses')
        .update(business)
        .eq('id', id);
        
      if (error) throw error;
      
      setBusinesses(prevBusinesses =>
        prevBusinesses.map(b => (b.id === id ? { ...b, ...business } : b))
      );
      
      toast.success('تم تحديث النشاط التجاري بنجاح');
      return true;
    } catch (error: any) {
      console.error('Error updating business:', error);
      toast.error('فشل في تحديث النشاط التجاري');
      return false;
    }
  };

  const deleteBusiness = async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('businesses')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      setBusinesses(prevBusinesses => prevBusinesses.filter(b => b.id !== id));
      
      // If deleted business was selected, select a new one
      if (selectedBusinessId === id) {
        const newBusiness = businesses.find(b => b.id !== id);
        setSelectedBusinessId(newBusiness ? newBusiness.id : '');
      }
      
      toast.success('تم حذف النشاط التجاري بنجاح');
      return true;
    } catch (error: any) {
      console.error('Error deleting business:', error);
      toast.error('فشل في حذف النشاط التجاري');
      return false;
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, []);

  return (
    <BusinessesContext.Provider
      value={{
        businesses,
        loading,
        error,
        selectedBusinessId,
        setSelectedBusinessId,
        fetchBusinesses,
        addBusiness,
        updateBusiness,
        deleteBusiness,
      }}
    >
      {children}
    </BusinessesContext.Provider>
  );
}

export function useBusinesses() {
  const context = useContext(BusinessesContext);
  
  if (context === undefined) {
    throw new Error('useBusinesses must be used within a BusinessesProvider');
  }
  
  return context;
}
