
export const generateProfitTrendData = (monthlyProfit: number) => {
  return [
    { month: 'يناير', profit: monthlyProfit * 0.8 },
    { month: 'فبراير', profit: monthlyProfit * 0.9 },
    { month: 'مارس', profit: monthlyProfit * 1.0 },
    { month: 'أبريل', profit: monthlyProfit * 1.1 },
    { month: 'مايو', profit: monthlyProfit * 1.2 },
    { month: 'يونيو', profit: monthlyProfit * 1.3 },
    { month: 'يوليو', profit: monthlyProfit * 1.25 },
    { month: 'أغسطس', profit: monthlyProfit * 1.4 },
    { month: 'سبتمبر', profit: monthlyProfit * 1.5 },
    { month: 'أكتوبر', profit: monthlyProfit * 1.45 },
    { month: 'نوفمبر', profit: monthlyProfit * 1.6 },
    { month: 'ديسمبر', profit: monthlyProfit * 1.7 },
  ];
};
