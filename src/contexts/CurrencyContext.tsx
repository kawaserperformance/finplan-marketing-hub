
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export type Currency = 'SAR' | 'USD' | 'EUR' | 'AED' | 'KWD' | 'QAR' | 'BHD' | 'OMR' | 'EGP';

export interface CurrencySymbol {
  code: Currency;
  symbol: string;
  name: string;
}

export const CURRENCY_OPTIONS: CurrencySymbol[] = [
  { code: 'SAR', symbol: 'ر.س', name: 'ريال سعودي' },
  { code: 'USD', symbol: '$', name: 'دولار أمريكي' },
  { code: 'EUR', symbol: '€', name: 'يورو' },
  { code: 'AED', symbol: 'د.إ', name: 'درهم إماراتي' },
  { code: 'KWD', symbol: 'د.ك', name: 'دينار كويتي' },
  { code: 'QAR', symbol: 'ر.ق', name: 'ريال قطري' },
  { code: 'BHD', symbol: 'د.ب', name: 'دينار بحريني' },
  { code: 'OMR', symbol: 'ر.ع', name: 'ريال عماني' },
  { code: 'EGP', symbol: 'ج.م', name: 'جنيه مصري' },
];

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => Promise<void>;
  formatCurrency: (amount: number) => string;
  currencySymbol: string;
  loading: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [currency, setCurrency] = useState<Currency>('SAR');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserCurrency = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('preferred_currency')
          .eq('id', user.id)
          .single();

        if (error) {
          console.error('Error fetching currency:', error);
          setLoading(false);
          return;
        }

        if (data?.preferred_currency) {
          setCurrency(data.preferred_currency as Currency);
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserCurrency();
  }, [user]);

  const updateCurrency = async (newCurrency: Currency): Promise<void> => {
    if (!user) return;
    
    try {
      setLoading(true);
      
      const { error } = await supabase
        .from('profiles')
        .update({ preferred_currency: newCurrency })
        .eq('id', user.id);

      if (error) {
        console.error('Error updating currency:', error);
        toast.error('حدث خطأ أثناء تحديث العملة');
        return;
      }

      setCurrency(newCurrency);
      toast.success('تم تحديث العملة بنجاح');
    } catch (error) {
      console.error('Error:', error);
      toast.error('حدث خطأ غير متوقع');
    } finally {
      setLoading(false);
    }
  };

  const getCurrencySymbol = (): string => {
    const currencyData = CURRENCY_OPTIONS.find(c => c.code === currency);
    return currencyData ? currencyData.symbol : 'ر.س';
  };

  const formatCurrency = (amount: number): string => {
    // Handle undefined, null, or NaN values
    if (amount === undefined || amount === null || isNaN(amount)) {
      return `0 ${getCurrencySymbol()}`;
    }
    return `${amount.toLocaleString('ar-SA')} ${getCurrencySymbol()}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency: updateCurrency,
        formatCurrency,
        currencySymbol: getCurrencySymbol(),
        loading
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
