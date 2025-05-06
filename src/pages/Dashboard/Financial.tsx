
import { useState } from 'react';
import { useFinancialData } from '@/hooks/useFinancialData';
import LoadingSpinner from '@/components/Financial/LoadingSpinner';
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
    setFormData,
    handleSave,
    calculateTotalOperatingCosts,
    calculateAnnualExpenses,
    calculateExpectedAnnualProfit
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
        onUpdateFormData={(field, value) => setFormData({ ...formData, [field]: value })}
        onUpdateCostBreakdown={setCostBreakdown}
        calculateTotalOperatingCosts={calculateTotalOperatingCosts}
        calculateAnnualExpenses={calculateAnnualExpenses}
        calculateExpectedAnnualProfit={calculateExpectedAnnualProfit}
      />
    </div>
  );
};

export default Financial;
