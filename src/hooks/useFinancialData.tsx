
import { useState, useEffect } from 'react';
import { useBusinessSelector } from '@/hooks/useBusinessSelector';
import { useFinancialRedux } from './financial/useFinancialRedux';
import { useFinancialFormState } from './financial/useFinancialFormState';
import { useFinancialCalculations } from './financial/useFinancialCalculations';
import { CostBreakdown } from '@/components/Financial/types';

const DEFAULT_COST_BREAKDOWN: CostBreakdown = {
  rent: 0,
  utilities: 0,
  salaries: 0,
  marketing: 0,
  other: 0,
};

export const useFinancialData = () => {
  const [selectedBusinessId, setSelectedBusinessId] = useState('');
  
  // استخدام selector للأعمال التجارية
  const { 
    businesses, 
    loading: loadingBusinesses,
    handleBusinessChange
  } = useBusinessSelector({
    onBusinessChange: (id) => setSelectedBusinessId(id),
  });
  
  // استخدام Redux للبيانات المالية
  const {
    financialInfo,
    products,
    costBreakdown: reduxCostBreakdown,
    loading: loadingFinancials,
    saving,
    handleSave: saveToRedux
  } = useFinancialRedux(selectedBusinessId);
  
  // إدارة حالة النموذج
  const {
    formData,
    updateFormField,
    costBreakdown,
    setCostBreakdown
  } = useFinancialFormState(financialInfo, reduxCostBreakdown || DEFAULT_COST_BREAKDOWN);
  
  // الحسابات المالية
  const {
    calculateTotalOperatingCosts,
    calculateAnnualExpenses,
    calculateExpectedAnnualProfit,
    calculatePaybackPeriod,
    profitTrendData
  } = useFinancialCalculations(products, formData, costBreakdown);
  
  // حفظ البيانات
  const handleSave = async () => {
    const totalCosts = calculateTotalOperatingCosts();
    const financialData = {
      ...formData,
      monthly_operating_costs: totalCosts
    };
    
    const result = await saveToRedux(financialData, costBreakdown);
    return !!result;
  };

  return {
    // بيانات الأعمال والتحميل
    loading: loadingBusinesses || loadingFinancials,
    businesses,
    selectedBusinessId,
    setSelectedBusinessId: handleBusinessChange,
    saving,
    
    // البيانات والنماذج
    formData,
    products,
    costBreakdown,
    profitTrendData,
    
    // معالجي الأحداث
    updateFormField,
    setCostBreakdown,
    handleSave,
    
    // دوال الحساب
    calculateTotalOperatingCosts,
    calculateAnnualExpenses,
    calculateExpectedAnnualProfit,
    calculatePaybackPeriod
  };
};
