
import React from 'react';
import { useFinancialData } from '@/hooks/useFinancialData';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import FinancialHeader from '@/components/Financial/FinancialHeader';
import FinancialContent from '@/components/Financial/FinancialContent';

const Financial = () => {
  const { 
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
    updateFormField,
    handleSave,
    calculateTotalOperatingCosts,
    calculateAnnualExpenses,
    calculateExpectedAnnualProfit,
    calculatePaybackPeriod
  } = useFinancialData();

  if (loading && businesses.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <FinancialHeader 
        saving={saving} 
        onSave={handleSave} 
        selectedBusinessId={selectedBusinessId} 
      />

      <FinancialContent
        loading={loading}
        businesses={businesses}
        selectedBusinessId={selectedBusinessId}
        formData={formData}
        products={products}
        costBreakdown={costBreakdown}
        profitTrendData={profitTrendData}
        onSelectBusiness={setSelectedBusinessId}
        onUpdateFormData={updateFormField}
        onUpdateCostBreakdown={setCostBreakdown}
        calculateTotalOperatingCosts={calculateTotalOperatingCosts}
        calculateAnnualExpenses={calculateAnnualExpenses}
        calculateExpectedAnnualProfit={calculateExpectedAnnualProfit}
        calculatePaybackPeriod={calculatePaybackPeriod}
      />
    </div>
  );
};

export default Financial;
