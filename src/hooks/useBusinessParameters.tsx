
import { useBusiness } from './useBusiness';
import { useBusinessParametersForm, BusinessParameters, BusinessParametersFormData, ValidationErrors } from './useBusinessParametersForm';
import { useBusinessParametersSave } from './useBusinessParametersSave';

interface UseBusinessParametersResult {
  loading: boolean;
  saving: boolean;
  businesses: {id: string, name: string}[];
  selectedBusinessId: string;
  businessParams: BusinessParameters | null;
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  setSelectedBusinessId: (id: string) => void;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  updateFormData: (name: keyof BusinessParametersFormData, value: number) => void;
  handleSave: () => Promise<boolean>;
}

export const useBusinessParameters = (userId: string | undefined): UseBusinessParametersResult => {
  const { businesses, selectedBusinessId, setSelectedBusinessId, loading: loadingBusinesses } = useBusiness(userId);
  const { businessParams, formData, setFormData, updateFormData, errors, validateAll, loading: loadingParams } = useBusinessParametersForm(selectedBusinessId);
  const { saving, saveParameters } = useBusinessParametersSave();

  const handleSave = async (): Promise<boolean> => {
    return await saveParameters(selectedBusinessId, formData, businessParams, validateAll);
  };

  return {
    loading: loadingBusinesses || loadingParams,
    saving,
    businesses,
    selectedBusinessId,
    businessParams,
    formData,
    errors,
    setSelectedBusinessId,
    setFormData,
    updateFormData,
    handleSave
  };
};

export type { BusinessParameters, BusinessParametersFormData, ValidationErrors };
