
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BusinessParametersFormData, ValidationErrors, defaultFormData } from '@/hooks/useBusinessParametersForm';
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
  
  // Actions
  setSelectedBusinessId: (id: string) => void;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  updateFormData: (name: keyof BusinessParametersFormData, value: number) => void;
  setActiveTab: (tab: string) => void;
  handleSave: () => Promise<void>;
}

const ParametersContext = createContext<ParametersContextType | undefined>(undefined);

export const ParametersProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("basic");
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [autoSaveTimer, setAutoSaveTimer] = useState<NodeJS.Timeout | null>(null);

  const {
    loading,
    saving,
    businesses,
    selectedBusinessId,
    formData,
    errors,
    setSelectedBusinessId,
    setFormData,
    updateFormData,
    handleSave: saveParameters
  } = useBusinessParameters(user?.id);

  // Check if there are any validation errors
  const hasErrors = Object.keys(errors).length > 0;

  // Check if there are any changes to be saved automatically
  useEffect(() => {
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
    }
    
    if (!hasErrors && selectedBusinessId) {
      const timer = setTimeout(() => {
        handleAutoSave();
      }, 5000);
      
      setAutoSaveTimer(timer);
    }
    
    return () => {
      if (autoSaveTimer) {
        clearTimeout(autoSaveTimer);
      }
    };
  }, [formData, errors, selectedBusinessId]);

  // Handler for save button click
  const handleSave = async (): Promise<void> => {
    setIsSaving(true);
    try {
      await saveParameters();
      setShowSuccess(true);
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
      if (!hasErrors) {
        await saveParameters();
        console.log("تم الحفظ التلقائي بنجاح");
      }
    } catch (error) {
      console.error("Failed to auto-save parameters:", error);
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
