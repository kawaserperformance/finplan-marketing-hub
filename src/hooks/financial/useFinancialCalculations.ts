
import { useMemo } from 'react';
import { Product, CostBreakdown } from '@/components/Financial/types';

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
    // تأكد من أن products هي مصفوفة صالحة ولديها عناصر
    const validProducts = Array.isArray(products) ? products : [];
    
    const totalMonthlyRevenue = validProducts.length > 0 
      ? validProducts.reduce((acc, product) => {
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

  // حساب بيانات اتجاهات الربح
  const profitTrendData = useMemo(() => {
    const totalMonthlyCost = calculateTotalOperatingCosts();
    
    // تأكد من أن products هي مصفوفة صالحة
    const validProducts = Array.isArray(products) ? products : [];
    
    const monthlyRevenue = validProducts.length > 0 
      ? validProducts.reduce((acc, p) => acc + ((p.price - p.cost) * 30), 0) 
      : totalMonthlyCost * 1.3; // تقدير الإيرادات إذا لم تكن هناك منتجات
    
    const monthlyProfit = monthlyRevenue - totalMonthlyCost;
    
    // توليد بيانات لمدة 24 شهر
    const data = [];
    for (let i = 1; i <= 24; i++) {
      // تطبيق معدل نمو تقديري بسيط (5% شهرياً)
      const growthFactor = 1 + (0.05 * (i - 1));
      data.push({
        month: `شهر ${i}`,
        profit: monthlyProfit * growthFactor
      });
    }
    return data;
  }, [products, costBreakdown]);

  // توليد توقعات مالية للإيرادات والتكاليف والأرباح
  const generateFinancialForecast = (months: number = 12) => {
    const totalMonthlyCost = calculateTotalOperatingCosts();
    
    // تأكد من أن products هي مصفوفة صالحة
    const validProducts = Array.isArray(products) ? products : [];
    
    const monthlyRevenue = validProducts.length > 0 
      ? validProducts.reduce((acc, p) => acc + (p.price * 30), 0) 
      : totalMonthlyCost * 1.3;
    
    const monthlyProfit = monthlyRevenue - totalMonthlyCost;
    
    const forecast = [];
    for (let i = 1; i <= months; i++) {
      // تطبيق معدلات نمو مختلفة للإيرادات والتكاليف
      const revenueGrowth = 1 + (0.03 * (i - 1)); // 3% نمو شهري للإيرادات
      const costGrowth = 1 + (0.02 * (i - 1));    // 2% نمو شهري للتكاليف
      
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
