
import { useEffect } from 'react';
import { useFinancialDataFetcher } from './financial/useFinancialDataFetcher';
import { useFinancialFormState } from './financial/useFinancialFormState';
import { useFinancialCalculations } from './financial/useFinancialCalculations';
import { useFinancialDataSaver } from './financial/useFinancialDataSaver';

export const useFinancialData = () => {
  const {
    loading,
    businesses,
    selectedBusinessId,
    setSelectedBusinessId,
    financialInfo,
    products,
    setFinancialInfo
  } = useFinancialDataFetcher();
  
  const {
    formData,
    setFormData,
    costBreakdown,
    setCostBreakdown,
    updateFormDataFromFinancialInfo
  } = useFinancialFormState(financialInfo);
  
  const {
    calculateTotalOperatingCosts,
    calculateAnnualExpenses,
    calculateExpectedAnnualProfit,
    profitTrendData
  } = useFinancialCalculations(products, formData, costBreakdown);
  
  const {
    saving,
    handleSave
  } = useFinancialDataSaver(selectedBusinessId, financialInfo, setFinancialInfo, products);
  
  // تحديث الفورم عند تغيير البيانات المالية
  useEffect(() => {
    updateFormDataFromFinancialInfo(financialInfo);
  }, [financialInfo]);
  
  // دالة وسيطة لحفظ البيانات
  const saveFinancialData = async () => {
    const totalCosts = calculateTotalOperatingCosts();
    const result = await handleSave(formData, totalCosts);
    
    if (result) {
      // تحديث البيانات المحلية بعد الحفظ
      setFormData({
        ...formData,
        ...result
      });
    }
  };

  return {
    loading, 
    saving, 
    businesses,
    selectedBusinessId,
    formData,
    products,
    costBreakdown,
    profitTrendData,
    setSelectedBusinessId,
    setCostBreakdown,
    setFormData,
    handleSave: saveFinancialData,
    calculateTotalOperatingCosts,
    calculateAnnualExpenses,
    calculateExpectedAnnualProfit
  };
};
