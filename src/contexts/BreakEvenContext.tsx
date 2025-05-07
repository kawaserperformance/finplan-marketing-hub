
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { BreakEvenData, defaultBreakEvenData } from '@/types/breakEven';
import { useBusinessList } from '@/hooks/useBusinessList';
import { useBreakEvenAnalysis } from '@/hooks/useBreakEvenAnalysis';
import { 
  calculateBreakEvenPoint, 
  calculateBreakEvenRevenue,
  calculateContributionMargin,
  calculateContributionMarginRatio,
  calculateSafetyMargin,
  calculateCurrentProfit,
  calculateVariableCostRatio,
  calculateFixedCostRatio,
  calculateUnitsForTargetProfit
} from '@/utils/breakEvenCalculations';

// Define BreakEvenContextType here instead of importing it
export interface BreakEvenContextType {
  businesses: {id: string, name: string}[];
  selectedBusinessId: string;
  setSelectedBusinessId: (id: string) => void;
  breakEvenData: BreakEvenData;
  setBreakEvenData: React.Dispatch<React.SetStateAction<BreakEvenData>>;
  loading: boolean;
  saving: boolean;
  saveBreakEvenData: () => Promise<boolean>;
  breakEvenPoint: number;
  breakEvenRevenue: number;
  contributionMargin: number;
  contributionMarginRatio: number;
  safetyMargin: number;
  currentProfit: number;
  variableCostRatio: number;
  fixedCostRatio: number;
  unitsForTarget: (targetProfit: number) => number;
}

const BreakEvenContext = createContext<BreakEvenContextType | undefined>(undefined);

export const BreakEvenProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { 
    businesses, 
    selectedBusinessId, 
    setSelectedBusinessId, 
    loading: businessLoading 
  } = useBusinessList(user?.id);
  
  const { 
    breakEvenData, 
    setBreakEvenData, 
    loading: dataLoading, 
    saving, 
    saveBreakEvenData: saveBreakEvenDataFn
  } = useBreakEvenAnalysis({ selectedBusinessId });

  // حساب نقطة التعادل وقيم مشتقة أخرى
  const breakEvenPoint = calculateBreakEvenPoint(breakEvenData);
  const breakEvenRevenue = calculateBreakEvenRevenue(breakEvenData);
  const contributionMargin = calculateContributionMargin(breakEvenData);
  const contributionMarginRatio = calculateContributionMarginRatio(breakEvenData);
  const safetyMargin = calculateSafetyMargin(breakEvenData);
  const currentProfit = calculateCurrentProfit(breakEvenData);
  const variableCostRatio = calculateVariableCostRatio(breakEvenData);
  const fixedCostRatio = calculateFixedCostRatio(breakEvenData);
  
  // دالة لحساب الوحدات المطلوبة لربح معين
  const unitsForTarget = (targetProfit: number) => {
    return calculateUnitsForTargetProfit(breakEvenData, targetProfit);
  };

  // Wrapper function to match the expected signature in BreakEvenContextType
  const saveBreakEvenData = async (): Promise<boolean> => {
    return saveBreakEvenDataFn(breakEvenData);
  };

  // الجمع بين حالات التحميل المختلفة
  const loading = businessLoading || dataLoading;

  return (
    <BreakEvenContext.Provider 
      value={{
        businesses,
        selectedBusinessId,
        setSelectedBusinessId,
        breakEvenData,
        setBreakEvenData,
        loading,
        saving,
        saveBreakEvenData,
        breakEvenPoint,
        breakEvenRevenue,
        contributionMargin,
        contributionMarginRatio,
        safetyMargin,
        currentProfit,
        variableCostRatio,
        fixedCostRatio,
        unitsForTarget
      }}
    >
      {children}
    </BreakEvenContext.Provider>
  );
};

export const useBreakEven = () => {
  const context = useContext(BreakEvenContext);
  if (context === undefined) {
    throw new Error('useBreakEven must be used within a BreakEvenProvider');
  }
  return context;
};
