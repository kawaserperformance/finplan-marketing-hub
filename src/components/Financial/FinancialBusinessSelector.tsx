
import { useBusinessSelector } from '@/hooks/useBusinessSelector';
import BusinessSelector from '@/components/shared/BusinessSelector';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

interface FinancialBusinessSelectorProps {
  onSelect: (businessId: string) => void;
  titleText?: string;
  descriptionText?: string;
}

const FinancialBusinessSelector = ({ 
  onSelect,
  titleText = "اختر النشاط التجاري",
  descriptionText = "اختر النشاط التجاري لعرض وإدارة بيانات الخطة المالية"
}: FinancialBusinessSelectorProps) => {
  const { 
    businesses,
    selectedBusinessId,
    handleBusinessChange,
    loading
  } = useBusinessSelector({ onBusinessChange: onSelect });
  
  if (loading) {
    return (
      <div className="flex items-center justify-center p-4 h-32 border rounded-md bg-muted/30">
        <LoadingSpinner size="small" />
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
      icon="financial"
    />
  );
};

export default FinancialBusinessSelector;
