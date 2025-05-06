
export interface MarketTrendData {
  name: string;
  marketSize: number;
  yourShare: number;
  projection?: boolean;
}

export interface MarketTrendChartProps {
  data: MarketTrendData[];
  isLoading?: boolean;
  error?: string | null;
}

export type TimeFrame = 'yearly' | 'quarterly' | 'monthly';
export type GrowthScenario = 'normal' | 'optimistic' | 'pessimistic';

export interface GrowthStatistics {
  market: string;
  share: string;
}

// إضافة أنواع جديدة للتحليلات
export interface MarketAnalysis {
  cagr: number;              // معدل النمو السنوي المركب
  marketPotential: number;   // حجم السوق المحتمل
  penetrationRate: number;   // معدل اختراق السوق
  growthRate: number;        // معدل النمو
  shareGrowth: number;       // نمو الحصة السوقية
  competitiveIndex: number;  // مؤشر المنافسة
}

export interface MarketInsight {
  type: 'positive' | 'negative' | 'neutral';
  message: string;
  recommendation?: string;
}
