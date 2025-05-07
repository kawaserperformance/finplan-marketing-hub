
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useBusiness } from '@/hooks/useBusiness';
import { useAuth } from '@/contexts/AuthContext';
import { BusinessParameters } from '@/hooks/useBusinessParameters';

// Определяем типы для контекста
interface ParametersContextType {
  selectedBusinessId: string;
  setSelectedBusinessId: (id: string) => void;
  businesses: Array<{ id: string; name: string }>;
  loading: boolean;
  formData: BusinessParameters | null;
  setFormData: (data: BusinessParameters | null) => void;
}

// Создаем контекст с значениями по умолчанию
const defaultContextValue: ParametersContextType = {
  selectedBusinessId: '',
  setSelectedBusinessId: () => {},
  businesses: [],
  loading: false,
  formData: null,
  setFormData: () => {}
};

// Создаем контекст
const ParametersContext = createContext<ParametersContextType>(defaultContextValue);

// Поставщик контекста
export const ParametersProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { businesses, loading: businessLoading, selectedBusinessId, setSelectedBusinessId } = useBusiness(user?.id);
  const [formData, setFormData] = useState<BusinessParameters | null>(null);
  
  // Инициализация формы с значениями по умолчанию, когда выбран бизнес
  useEffect(() => {
    if (selectedBusinessId && !formData) {
      setFormData({
        business_id: selectedBusinessId,
        monthly_units: 100,
        unit_direct_cost: 50,
        monthly_fixed_cost: 5000,
        unit_price: 100,
        profit_margin_percentage: 20,
        variable_cost_percentage: 60,
        initial_investment: 50000,
        tofu_percentage: 40,
        mofu_percentage: 40,
        bofu_percentage: 20
      });
    }
  }, [selectedBusinessId, formData]);

  return (
    <ParametersContext.Provider 
      value={{ 
        selectedBusinessId, 
        setSelectedBusinessId, 
        businesses, 
        loading: businessLoading, 
        formData,
        setFormData
      }}
    >
      {children}
    </ParametersContext.Provider>
  );
};

// Пользовательский хук для использования контекста параметров
export const useParameters = (): ParametersContextType => {
  const context = useContext(ParametersContext);
  if (!context) {
    throw new Error('useParameters должен использоваться внутри ParametersProvider');
  }
  return context;
};

export default ParametersContext;
