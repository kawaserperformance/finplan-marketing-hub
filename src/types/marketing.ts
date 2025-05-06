
// قائمة القنوات التسويقية المتاحة
export type MarketingChannel = 
  | 'social_media' 
  | 'search_engine' 
  | 'email' 
  | 'content' 
  | 'influencer' 
  | 'print' 
  | 'radio' 
  | 'tv' 
  | 'sms';

// فئات التكاليف التسويقية
export type MarketingCostCategory = 
  | 'tofu'   // Top of Funnel
  | 'mofu'   // Middle of Funnel
  | 'bofu'   // Bottom of Funnel
  | 'other'; // تكاليف أخرى

// معلومات استراتيجية التسويق من قاعدة البيانات
export interface MarketingStrategyInfo {
  id: string;
  business_id: string;
  channels: string[];
  budget: number;
  ad_cost_percentage: number;
  created_at: string;
  updated_at: string;
}

// معلومات القمع التسويقي
export interface MarketingFunnelParams {
  tofu_percentage: number;
  mofu_percentage: number;
  bofu_percentage: number;
}

// بيانات نموذج استراتيجية التسويق
export interface MarketingFormData extends MarketingFunnelParams {
  budget: number;
  ad_cost_percentage: number;
  channels: string[];
}

// نوع تكلفة التسويق
export interface MarketingCost {
  id: string;
  business_id: string;
  name: string;
  category: MarketingCostCategory;
  description: string | null;
  cost: number;
  created_at: string;
  updated_at: string;
}

// نتيجة استخدام استراتيجية التسويق
export interface UseMarketingStrategyResult {
  loading: boolean;
  saving: boolean;
  marketingInfo: MarketingStrategyInfo | null;
  marketingCosts: MarketingCost[];
  formData: MarketingFormData;
  handleSaveStrategy: () => Promise<boolean>;
  handleAddCost: (costData: Omit<MarketingCost, 'id' | 'business_id' | 'created_at' | 'updated_at'>) => Promise<boolean>;
  handleUpdateCost: (id: string, costData: Omit<MarketingCost, 'id' | 'business_id' | 'created_at' | 'updated_at'>) => Promise<boolean>;
  handleDeleteCost: (id: string) => Promise<void>;
  updateFormData: (field: keyof MarketingFormData, value: any) => void;
  handleChannelToggle: (channelId: string) => void;
  updateFunnelPercentage: (stage: string, value: number) => void;
}

// بيانات تكامل السوق
export interface MarketData {
  target_market: string | null;
  market_size: number | null;
  market_share: number | null;
  competitors: string | null;
}
