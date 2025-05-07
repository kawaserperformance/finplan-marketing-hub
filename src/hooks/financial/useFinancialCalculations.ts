
import { Product, CostBreakdown } from '@/components/Financial/types';
import { generateProfitTrendData } from '@/utils/financialUtils';

export const useFinancialCalculations = (
  products: Product[], 
  formData: { monthly_operating_costs: number },
  costBreakdown: CostBreakdown
) => {
  
  const calculateTotalOperatingCosts = () => {
    return formData.monthly_operating_costs + 
      Object.values(costBreakdown).reduce((acc, curr) => acc + curr, 0);
  };
  
  const calculateAnnualExpenses = () => {
    return calculateTotalOperatingCosts() * 12;
  };
  
  const calculateExpectedAnnualProfit = () => {
    const totalMonthlyRevenue = products.reduce((acc, product) => acc + product.price, 0) * 30; // تقدير تقريبي
    return totalMonthlyRevenue * 12 - calculateAnnualExpenses();
  };

  // حساب بيانات توقعات الربح
  const getProfitTrendData = () => {
    const totalMonthlyCost = calculateTotalOperatingCosts();
    const monthlyRevenue = products.length > 0 
      ? products.reduce((acc, p) => acc + (p.price * 30), 0) 
      : totalMonthlyCost * 1.2; // Estimate revenue if no products
    
    const monthlyProfit = monthlyRevenue - totalMonthlyCost;
    return generateProfitTrendData(monthlyProfit);
  };

  return {
    calculateTotalOperatingCosts,
    calculateAnnualExpenses,
    calculateExpectedAnnualProfit,
    profitTrendData: getProfitTrendData()
  };
};
