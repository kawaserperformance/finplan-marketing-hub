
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
  const { setSelectedBusinessId, selectedBusinessId } = useParameters();
  
  return (
    <div className="mb-6">
      <FinancialBusinessSelector 
        onSelect={setSelectedBusinessId}
        selectedBusinessId={selectedBusinessId}
        titleText="اختر النشاط التجاري"
        descriptionText="اختر النشاط التجاري لعرض وإدارة المعلمات الحسابية"
      />
    </div>
  );
};

// Main content wrapper with loading state
const ParametersPageContent = () => {
  const { loading, businesses, selectedBusinessId } = useParameters();
  
  if (businesses.length === 0 && !loading) {
    return <NoBusinessesState />;
  }

  return (
    <LoadingContainer loading={loading}>
      {selectedBusinessId ? (
        <>
          <ParametersBusinessSelector />
          <ParametersContent />
        </>
      ) : businesses.length > 0 ? (
        <div className="space-y-4">
          <p className="text-muted-foreground">الرجاء اختيار نشاط تجاري للبدء.</p>
          <ParametersBusinessSelector />
        </div>
      ) : null}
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
