
import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define types for our context
interface ParametersContextType {
  selectedBusinessId: string;
  setSelectedBusinessId: (id: string) => void;
  businesses: Array<{ id: string; name: string }>;
  loading: boolean;
  formData: {
    monthly_units: number;
    unit_direct_cost: number;
    monthly_fixed_cost: number;
    unit_price: number;
  };
}

// Create default context values
const defaultContextValue: ParametersContextType = {
  selectedBusinessId: '',
  setSelectedBusinessId: () => {},
  businesses: [],
  loading: false,
  formData: {
    monthly_units: 0,
    unit_direct_cost: 0,
    monthly_fixed_cost: 0,
    unit_price: 0
  }
};

// Create context
const ParametersContext = createContext<ParametersContextType>(defaultContextValue);

// Provider component
export const ParametersProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [businesses, setBusinesses] = useState<Array<{ id: string; name: string }>>([]);
  
  // Default empty form data until we get real data
  const formData = {
    monthly_units: 100,
    unit_direct_cost: 50,
    monthly_fixed_cost: 5000,
    unit_price: 100
  };

  return (
    <ParametersContext.Provider 
      value={{ 
        selectedBusinessId, 
        setSelectedBusinessId, 
        businesses, 
        loading: false, 
        formData 
      }}
    >
      {children}
    </ParametersContext.Provider>
  );
};

// Custom hook to use parameters context
export const useParameters = (): ParametersContextType => {
  const context = useContext(ParametersContext);
  if (!context) {
    throw new Error('useParameters must be used within a ParametersProvider');
  }
  return context;
};

export default ParametersContext;
