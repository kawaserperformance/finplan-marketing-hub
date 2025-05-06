
import { MarketingCost } from "@/components/Marketing/MarketingCostsList";

export interface MarketingStrategyInfo {
  id: string;
  business_id: string;
  channels: string[] | null;
  budget: number | null;
  ad_cost_percentage: number | null;
  created_at: string;
  updated_at: string;
}

export interface MarketingFormData {
  budget: number;
  ad_cost_percentage: number;
  channels: string[];
  tofu_percentage: number;
  mofu_percentage: number;
  bofu_percentage: number;
}

export interface UseMarketingStrategyResult {
  loading: boolean;
  saving: boolean;
  marketingInfo: MarketingStrategyInfo | null;
  marketingCosts: MarketingCost[];
  formData: MarketingFormData;
  handleSaveStrategy: () => Promise<boolean>;
  handleAddCost: (costData: Omit<MarketingCost, 'id' | 'business_id'>) => Promise<boolean>;
  handleUpdateCost: (id: string, costData: Omit<MarketingCost, 'id' | 'business_id'>) => Promise<boolean>;
  handleDeleteCost: (id: string) => Promise<void>;
  updateFormData: (field: keyof MarketingFormData, value: any) => void;
  handleChannelToggle: (channelId: string) => void;
  updateFunnelPercentage: (stage: string, value: number) => void;
}
