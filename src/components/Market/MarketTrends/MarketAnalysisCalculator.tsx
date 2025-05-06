
import { MarketTrendData, MarketAnalysis } from './types';

export const calculateMarketAnalysis = (data: MarketTrendData[]): MarketAnalysis => {
  // فلترة البيانات غير المتوقعة
  const actualData = data.filter(item => !item.projection);
  
  if (actualData.length < 2) {
    // بيانات افتراضية إذا لم تكن هناك بيانات كافية
    return {
      cagr: 0,
      marketPotential: 0,
      penetrationRate: 0,
      growthRate: 0,
      shareGrowth: 0,
      competitiveIndex: 0.5
    };
  }
  
  // إحضار أول وآخر قيمة لحساب معدل النمو
  const firstEntry = actualData[0];
  const lastEntry = actualData[actualData.length - 1];
  const yearsDiff = parseInt(lastEntry.name) - parseInt(firstEntry.name);
  
  // حساب معدل النمو السنوي المركب (CAGR)
  const marketCAGR = yearsDiff > 0 
    ? ((lastEntry.marketSize / firstEntry.marketSize) ** (1 / yearsDiff) - 1) * 100
    : 0;
  
  const shareCAGR = yearsDiff > 0 && firstEntry.yourShare > 0
    ? ((lastEntry.yourShare / firstEntry.yourShare) ** (1 / yearsDiff) - 1) * 100
    : 0;
  
  // حساب معدل اختراق السوق الحالي (نسبة حصتك من إجمالي السوق)
  const penetrationRate = lastEntry.marketSize > 0 
    ? (lastEntry.yourShare / lastEntry.marketSize) * 100
    : 0;
  
  // تقدير حجم السوق المحتمل (بناءً على متوسط النمو السنوي + 20%)
  const estimatedGrowthFactor = 1 + (marketCAGR / 100) * 1.2;
  const marketPotential = lastEntry.marketSize * (estimatedGrowthFactor ** 3); // تقدير لـ 3 سنوات قادمة
  
  // حساب مؤشر المنافسة (قيمة بين 0 و1)
  // كلما كان الفرق بين نمو حصتك ونمو السوق أكبر، كلما قلت المنافسة
  const growthDifference = shareCAGR - marketCAGR;
  const competitiveIndex = Math.max(0, Math.min(1, 0.5 - (growthDifference / 200)));
  
  return {
    cagr: marketCAGR,
    marketPotential,
    penetrationRate,
    growthRate: marketCAGR,
    shareGrowth: shareCAGR,
    competitiveIndex
  };
};

export default calculateMarketAnalysis;
