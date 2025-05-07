
import { useMemo } from 'react';
import { Product, CostBreakdown } from '@/components/Financial/types';
import { generateProfitTrendData } from '@/utils/financialUtils';

export const useFinancialCalculations = (
  products: Product[], 
  formData: { monthly_operating_costs: number, initial_investment: number },
  costBreakdown: CostBreakdown
) => {
  
  const calculateTotalOperatingCosts = () => {
    return Object.values(costBreakdown).reduce((acc, curr) => acc + curr, 0);
  };
  
  const calculateAnnualExpenses = () => {
    return calculateTotalOperatingCosts() * 12;
  };
  
  const calculateExpectedAnnualProfit = () => {
    const totalMonthlyRevenue = products.length > 0 
      ? products.reduce((acc, product) => {
          const profit = product.price - product.cost;
          // تقدير تقريبي لعدد الوحدات المباعة شهرياً
          const estimatedMonthlySales = 30; 
          return acc + (profit * estimatedMonthlySales);
        }, 0)
      : calculateTotalOperatingCosts() * 0.3; // تقدير إذا لم تكن هناك منتجات
    
    return totalMonthlyRevenue * 12 - calculateAnnualExpenses();
  };
  
  // حساب فترة استرداد رأس المال (بالشهور)
  const calculatePaybackPeriod = () => {
    if (formData.initial_investment <= 0 || !formData.initial_investment) return 0;
    
    const monthlyProfit = calculateExpectedAnnualProfit() / 12;
    if (monthlyProfit <= 0) return 0;
    
    return formData.initial_investment / monthlyProfit;
  };

  // حساب بيانات توقعات الربح
  const profitTrendData = useMemo(() => {
    const totalMonthlyCost = calculateTotalOperatingCosts();
    const monthlyRevenue = products.length > 0 
      ? products.reduce((acc, p) => acc + ((p.price - p.cost) * 30), 0) 
      : totalMonthlyCost * 1.3; // تقدير الإيرادات إذا لم تكن هناك منتجات
    
    const monthlyProfit = monthlyRevenue - totalMonthlyCost;
    return generateProfitTrendData(monthlyProfit, 24); // توليد بيانات لمدة 24 شهر
  }, [products, costBreakdown]);

  return {
    calculateTotalOperatingCosts,
    calculateAnnualExpenses,
    calculateExpectedAnnualProfit,
    calculatePaybackPeriod,
    profitTrendData
  };
};
