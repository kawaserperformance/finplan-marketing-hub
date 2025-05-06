
import { useBusiness } from './useBusiness';
import { useBusinessParametersForm, BusinessParameters, BusinessParametersFormData } from './useBusinessParametersForm';
import { useBusinessParametersSave } from './useBusinessParametersSave';

interface UseBusinessParametersResult {
  loading: boolean;
  saving: boolean;
  businesses: {id: string, name: string}[];
  selectedBusinessId: string;
  businessParams: BusinessParameters | null;
  formData: BusinessParametersFormData;
  setSelectedBusinessId: (id: string) => void;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  handleSave: () => Promise<void>;
}

export const useBusinessParameters = (userId: string | undefined): UseBusinessParametersResult => {
  const { businesses, selectedBusinessId, setSelectedBusinessId, loading: loadingBusinesses } = useBusiness(userId);
  const { businessParams, formData, setFormData, loading: loadingParams } = useBusinessParametersForm(selectedBusinessId);
  const { saving, saveParameters } = useBusinessParametersSave();

  const handleSave = async () => {
    await saveParameters(selectedBusinessId, formData, businessParams);
  };

  return {
    loading: loadingBusinesses || loadingParams,
    saving,
    businesses,
    selectedBusinessId,
    businessParams,
    formData,
    setSelectedBusinessId,
    setFormData,
    handleSave
  };
};

export type { BusinessParameters, BusinessParametersFormData };
