
import React, { lazy, Suspense } from "react";
import { ParametersProvider } from "@/contexts/ParametersContext";
import { useAuth } from '@/contexts/AuthContext';
import { useParameters } from "@/contexts/ParametersContext";
import ParametersHeader from "@/components/Parameters/layout/ParametersHeader";
import { LoadingContainer } from "@/components/shared/LoadingStates";
import NoBusinessesState from "@/components/Parameters/layout/NoBusinessesState";
import FinancialBusinessSelector from "@/components/Financial/FinancialBusinessSelector";
import ParametersContent from "@/components/Parameters/layout/ParametersContent";

// Business selector with parameters context
const ParametersBusinessSelector = () => {
  const { setSelectedBusinessId } = useParameters();
  
  return (
    <FinancialBusinessSelector 
      onSelect={setSelectedBusinessId}
      titleText="اختر النشاط التجاري"
      descriptionText="اختر النشاط التجاري لعرض وإدارة المعلمات الحسابية"
    />
  );
};

// Main content wrapper with loading state
const ParametersPageContent = () => {
  const { loading, businesses } = useParameters();
  
  if (businesses.length === 0 && !loading) {
    return <NoBusinessesState />;
  }

  return (
    <LoadingContainer loading={loading}>
      <ParametersBusinessSelector />
      <ParametersContent />
    </LoadingContainer>
  );
};

// Main Parameters page component
const Parameters = () => {
  const { user } = useAuth();
  
  return (
    <ParametersProvider>
      <div className="space-y-6">
        <ParametersHeader />
        <ParametersPageContent />
      </div>
    </ParametersProvider>
  );
};

export default Parameters;
