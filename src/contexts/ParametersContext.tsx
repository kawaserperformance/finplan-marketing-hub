
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BusinessParametersFormData, ValidationErrors } from '@/components/Parameters/types';
import { useBusinessParameters } from '@/hooks/useBusinessParameters';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface ParametersContextType {
  // State
  businesses: { id: string; name: string }[];
  selectedBusinessId: string;
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  activeTab: string;
  loading: boolean;
  saving: boolean;
  showSuccess: boolean;
  hasErrors: boolean;
  hasUnsavedChanges: boolean;
  
  // Actions
  setSelectedBusinessId: (id: string) => void;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  updateFormData: (name: keyof BusinessParametersFormData, value: number) => void;
  setActiveTab: (tab: string) => void;
  handleSave: () => Promise<void>;
}

const defaultFormData: BusinessParametersFormData = {
  monthly_units: 0,
  unit_direct_cost: 0,
  monthly_fixed_cost: 0,
  profit_margin_percentage: 0,
  variable_cost_percentage: 0,
  initial_investment: 0,
  tofu_percentage: 40,
  mofu_percentage: 30,
  bofu_percentage: 30,
};

const ParametersContext = createContext<ParametersContextType | undefined>(undefined);

export const ParametersProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("basic");
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [autoSaveTimer, setAutoSaveTimer] = useState<NodeJS.Timeout | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const {
    loading,
    saving,
    businesses,
    selectedBusinessId,
    businessParams,
    formData,
    errors,
    setSelectedBusinessId,
    setFormData,
    updateFormData: updateBusinessParameters,
    handleSave: saveParameters
  } = useBusinessParameters(user?.id);

  // Check if there are any validation errors
  const hasErrors = Object.keys(errors).length > 0;

  // Wrapped updateFormData to track unsaved changes
  const updateFormData = (name: keyof BusinessParametersFormData, value: number) => {
    updateBusinessParameters(name, value);
    setHasUnsavedChanges(true);
  };

  // Check if there are any changes to be saved automatically
  useEffect(() => {
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
    }
    
    if (!hasErrors && selectedBusinessId && hasUnsavedChanges) {
      const timer = setTimeout(() => {
        handleAutoSave();
      }, 2000); // 2 seconds delay for auto-saving
      
      setAutoSaveTimer(timer);
    }
    
    return () => {
      if (autoSaveTimer) {
        clearTimeout(autoSaveTimer);
      }
    };
  }, [formData, errors, selectedBusinessId, hasUnsavedChanges]);

  // Handler for save button click
  const handleSave = async (): Promise<void> => {
    setIsSaving(true);
    try {
      await saveParameters();
      setShowSuccess(true);
      setHasUnsavedChanges(false);
      toast.success("تم حفظ المعلمات بنجاح");
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to save parameters:", error);
      toast.error("حدث خطأ أثناء حفظ المعلمات");
    } finally {
      setIsSaving(false);
    }
  };
  
  // Handler for auto-saving
  const handleAutoSave = async (): Promise<void> => {
    try {
      if (!hasErrors && selectedBusinessId) {
        await saveParameters();
        setHasUnsavedChanges(false);
        // Only show a subtle indicator of success rather than a toast for auto-save
        console.log("تم الحفظ التلقائي بنجاح");
      }
    } catch (error) {
      console.error("Failed to auto-save parameters:", error);
      toast.error("فشل الحفظ التلقائي للمعلمات");
      setHasUnsavedChanges(true);
    }
  };

  const value = {
    businesses,
    selectedBusinessId,
    formData,
    errors,
    activeTab,
    loading,
    saving: saving || isSaving,
    showSuccess,
    hasErrors,
    hasUnsavedChanges,
    setSelectedBusinessId,
    setFormData,
    updateFormData,
    setActiveTab,
    handleSave
  };

  return (
    <ParametersContext.Provider value={value}>
      {children}
    </ParametersContext.Provider>
  );
};

export const useParameters = (): ParametersContextType => {
  const context = useContext(ParametersContext);
  if (context === undefined) {
    throw new Error("useParameters must be used within a ParametersProvider");
  }
  return context;
};
