
import React from 'react';
import { useParameters } from '@/contexts/ParametersContext';
import { ParametersHeader } from './ParametersHeader';
import { ParametersTabs } from './ParametersTabs';
import SaveParametersCard from './SaveParametersCard';
import { ParametersLoadingState } from './ParametersLoadingState';
import { NoBusinessesState } from './NoBusinessesState';
import BasicParametersTab from '../tabs/BasicParametersTab';
import MarketingParametersTab from '../tabs/MarketingParametersTab';

const ParametersContent: React.FC = () => {
  const { 
    loading, 
    businesses, 
    selectedBusinessId, 
    activeTab, 
    hasErrors, 
    saving, 
    showSuccess, 
    hasUnsavedChanges,
    handleSave 
  } = useParameters();

  if (loading) {
    return <ParametersLoadingState />;
  }

  if (!businesses || businesses.length === 0) {
    return <NoBusinessesState />;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <ParametersHeader />

      <SaveParametersCard 
        saving={saving}
        hasErrors={hasErrors}
        showSuccess={showSuccess}
        hasUnsavedChanges={hasUnsavedChanges}
        onSave={handleSave}
      />
      
      <ParametersTabs />

      <div className="mt-6">
        {activeTab === "basic" && <BasicParametersTab />}
        {activeTab === "marketing" && <MarketingParametersTab />}
      </div>
    </div>
  );
};

export default ParametersContent;
