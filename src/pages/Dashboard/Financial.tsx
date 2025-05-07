
import React, { useState, useEffect } from 'react';
import { useBusinessSelector } from '@/hooks/useBusinessSelector';
import { useFinancialReduxApi } from '@/hooks/financial/useFinancialReduxApi';
import { useFinancialFormState } from '@/hooks/financial/useFinancialFormState';
import { useFinancialCalculations } from '@/hooks/financial/useFinancialCalculations';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import FinancialHeader from '@/components/Financial/FinancialHeader';
import FinancialContent from '@/components/Financial/FinancialContent';
import NoBusinessState from '@/components/Financial/NoBusinessState';

const DEFAULT_COST_BREAKDOWN = {
  rent: 0,
  utilities: 0,
  salaries: 0,
  marketing: 0,
  other: 0,
};

const Financial = () => {
  // استخدام selector للأعمال التجارية
  const { 
    businesses, 
    selectedBusinessId,
    setSelectedBusiness,
    loading: loadingBusinesses 
  } = useBusinessSelector();
  
  // استخدام Redux للبيانات المالية
  const {
    financialInfo,
    products,
    costBreakdown: reduxCostBreakdown,
    loading: loadingFinancials,
    saving,
    handleSave: saveToRedux,
    formatFinancialValue
  } = useFinancialReduxApi(selectedBusinessId || '');
  
  // إدارة حالة النموذج
  const {
    formData,
    updateFormField,
    costBreakdown,
    setCostBreakdown
  } = useFinancialFormState(financialInfo, reduxCostBreakdown || DEFAULT_COST_BREAKDOWN);
  
  // تأكد من أن products هو دائما مصفوفة
  const safeProducts = Array.isArray(products) ? products : [];

  // الحسابات المالية
  const {
    calculateTotalOperatingCosts,
    calculateAnnualExpenses,
    calculateExpectedAnnualProfit,
    calculatePaybackPeriod,
    profitTrendData,
    generateFinancialForecast
  } = useFinancialCalculations(safeProducts, formData, costBreakdown);
  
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

  // بيانات توقعات مالية للعرض في الرسم البياني
  const [forecastData, setForecastData] = useState([]);

  // توليد بيانات التوقعات عند تحميل البيانات أو تغييرها
  useEffect(() => {
    if (Array.isArray(products) && products.length > 0 && !loadingFinancials) {
      const forecast = generateFinancialForecast(12); // توليد توقعات لـ 12 شهر
      setForecastData(forecast);
    } else {
      // إذا لم تكن هناك منتجات، نقوم بتعيين مصفوفة فارغة للتوقعات
      setForecastData([]);
    }
  }, [products, costBreakdown, formData, loadingFinancials, generateFinancialForecast]);

  if (loadingBusinesses && !Array.isArray(businesses)) {
    return <LoadingSpinner />;
  }

  // تأكد من أن businesses هي مصفوفة
  const safeBusinesses = Array.isArray(businesses) ? businesses : [];

  // إذا لم تكن هناك أعمال تجارية بعد
  if (safeBusinesses.length === 0) {
    return <NoBusinessState />;
  }

  return (
    <div className="space-y-6">
      <FinancialHeader 
        saving={saving} 
        onSave={handleSave} 
        selectedBusinessId={selectedBusinessId || ''}
        formatCurrency={formatFinancialValue}
      />

      <FinancialContent
        loading={loadingFinancials}
        businesses={safeBusinesses}
        selectedBusinessId={selectedBusinessId || ''}
        formData={formData}
        products={safeProducts}
        costBreakdown={costBreakdown}
        profitTrendData={profitTrendData || []}
        forecastData={forecastData}
        onSelectBusiness={setSelectedBusiness}
        onUpdateFormData={updateFormField}
        onUpdateCostBreakdown={setCostBreakdown}
        calculateTotalOperatingCosts={calculateTotalOperatingCosts}
        calculateAnnualExpenses={calculateAnnualExpenses}
        calculateExpectedAnnualProfit={calculateExpectedAnnualProfit}
        calculatePaybackPeriod={calculatePaybackPeriod}
        formatCurrency={formatFinancialValue}
      />
    </div>
  );
};

export default Financial;
