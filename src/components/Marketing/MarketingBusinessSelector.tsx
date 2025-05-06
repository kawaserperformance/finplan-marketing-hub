
import { useBusinessSelector } from '@/hooks/useBusinessSelector';
import BusinessSelector from '@/components/shared/BusinessSelector';

interface MarketingBusinessSelectorProps {
  onBusinessChange: (businessId: string) => void;
  titleText?: string;
  descriptionText?: string;
}

const MarketingBusinessSelector = ({ 
  onBusinessChange,
  titleText = "اختر النشاط التجاري",
  descriptionText = "اختر النشاط التجاري لعرض وإدارة استراتيجية التسويق"
}: MarketingBusinessSelectorProps) => {
  const { 
    businesses,
    selectedBusinessId,
    handleBusinessChange,
    loading
  } = useBusinessSelector({ onBusinessChange });
  
  if (loading) {
    return (
      <div className="flex items-center justify-center p-4 h-32 border rounded-md bg-muted/30">
        <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  return (
    <BusinessSelector
      businesses={businesses} 
      selectedBusinessId={selectedBusinessId}
      onBusinessChange={handleBusinessChange}
      titleText={titleText}
      descriptionText={descriptionText}
      icon="marketing"
    />
  );
};

export default MarketingBusinessSelector;
