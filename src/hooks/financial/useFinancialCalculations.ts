
import { useMemo } from 'react';
import { Product, CostBreakdown } from '@/components/Financial/types';

export const useFinancialCalculations = (
  products: Product[], 
  formData: { monthly_operating_costs: number, initial_investment: number },
  costBreakdown: CostBreakdown
) => {
  
  const calculateTotalOperatingCosts = () => {
    return Object.values(costBreakdown).reduce((acc, curr) => acc + (curr || 0), 0);
  };
  
  const calculateAnnualExpenses = () => {
    return calculateTotalOperatingCosts() * 12;
  };
  
  // Use useMemo to avoid recalculation on each render
  const profitTrendData = useMemo(() => {
    const totalMonthlyCost = calculateTotalOperatingCosts();
    
    // Ensure products is an array
    const validProducts = Array.isArray(products) ? products : [];
    
    // Calculate monthly revenue based on products or estimated from costs
    const monthlyRevenue = validProducts.length > 0 
      ? validProducts.reduce((acc, p) => acc + ((p?.price || 0) - (p?.cost || 0)) * 30, 0) 
      : totalMonthlyCost * 1.3; // estimated revenue if no products
    
    const monthlyProfit = monthlyRevenue - totalMonthlyCost;
    
    // Generate data for 24 months
    const data = [];
    for (let i = 1; i <= 24; i++) {
      // Apply a simple growth factor (5% monthly)
      const growthFactor = 1 + (0.05 * (i - 1));
      data.push({
        month: `شهر ${i}`,
        profit: monthlyProfit * growthFactor
      });
    }
    return data;
  }, [products, costBreakdown, calculateTotalOperatingCosts]);
  
  const calculateExpectedAnnualProfit = () => {
    // Ensure products is an array
    const validProducts = Array.isArray(products) ? products : [];
    
    const totalMonthlyRevenue = validProducts.length > 0 
      ? validProducts.reduce((acc, product) => {
          const profit = (product?.price || 0) - (product?.cost || 0);
          // Estimated monthly sales
          const estimatedMonthlySales = 30; 
          return acc + (profit * estimatedMonthlySales);
        }, 0)
      : calculateTotalOperatingCosts() * 0.3; // Estimate if no products
    
    return totalMonthlyRevenue * 12 - calculateAnnualExpenses();
  };
  
  // Calculate payback period (in months)
  const calculatePaybackPeriod = () => {
    if (formData.initial_investment <= 0 || !formData.initial_investment) return 0;
    
    const monthlyProfit = calculateExpectedAnnualProfit() / 12;
    if (monthlyProfit <= 0) return 0;
    
    return formData.initial_investment / monthlyProfit;
  };

  // Generate financial forecast
  const generateFinancialForecast = (months: number = 12) => {
    const totalMonthlyCost = calculateTotalOperatingCosts();
    
    // Ensure products is an array
    const validProducts = Array.isArray(products) ? products : [];
    
    const monthlyRevenue = validProducts.length > 0 
      ? validProducts.reduce((acc, p) => acc + ((p?.price || 0) * 30), 0) 
      : totalMonthlyCost * 1.3;
    
    const monthlyProfit = monthlyRevenue - totalMonthlyCost;
    
    const forecast = [];
    for (let i = 1; i <= months; i++) {
      // Apply different growth rates for revenue and costs
      const revenueGrowth = 1 + (0.03 * (i - 1)); // 3% monthly revenue growth
      const costGrowth = 1 + (0.02 * (i - 1));    // 2% monthly cost growth
      
      const forecastRevenue = monthlyRevenue * revenueGrowth;
      const forecastCost = totalMonthlyCost * costGrowth;
      
      forecast.push({
        month: `شهر ${i}`,
        revenue: forecastRevenue,
        costs: forecastCost,
        profit: forecastRevenue - forecastCost
      });
    }
    
    return forecast;
  };

  return {
    calculateTotalOperatingCosts,
    calculateAnnualExpenses,
    calculateExpectedAnnualProfit,
    calculatePaybackPeriod,
    profitTrendData,
    generateFinancialForecast
  };
};
