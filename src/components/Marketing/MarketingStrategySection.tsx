
import StrategySection from './Strategy/StrategySection';
import { MarketingFormData } from '@/types/marketing';

interface MarketingStrategyProps {
  formData: MarketingFormData;
  saving: boolean;
  updateFormData: (field: keyof MarketingFormData, value: any) => void;
  handleChannelToggle: (channelId: string) => void;
  updateFunnelPercentage: (stage: string, value: number) => void;
  handleSaveStrategy: () => Promise<boolean>;
  marketData: any;
}

const MarketingStrategySection = (props: MarketingStrategyProps) => {
  return <StrategySection {...props} />;
};

export default MarketingStrategySection;
