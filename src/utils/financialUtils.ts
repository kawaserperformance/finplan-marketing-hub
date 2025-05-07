
/**
 * Generate profit trend data for chart visualization
 * @param baseProfit Base monthly profit
 * @param months Number of months to generate (default: 12)
 * @returns Array of objects with month and profit data
 */
export const generateProfitTrendData = (baseProfit: number, months: number = 12) => {
  const data = [];
  
  for (let i = 1; i <= months; i++) {
    data.push({
      month: i,
      profit: baseProfit
    });
  }
  
  return data;
};

/**
 * Calculate cumulative profit over months
 * @param monthlyProfit Monthly profit
 * @param months Number of months
 * @returns Total cumulative profit
 */
export const calculateCumulativeProfit = (monthlyProfit: number, months: number): number => {
  return monthlyProfit * months;
};

/**
 * Calculate payback period in months
 * @param initialInvestment Initial investment amount
 * @param monthlyProfit Monthly profit
 * @returns Payback period in months
 */
export const calculatePaybackPeriod = (initialInvestment: number, monthlyProfit: number): number => {
  if (monthlyProfit <= 0 || initialInvestment <= 0) {
    return 0;
  }
  
  return initialInvestment / monthlyProfit;
};
