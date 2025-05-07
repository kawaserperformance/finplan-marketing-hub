
import React, { useState } from "react";
import { useCompetitorAnalysis } from "@/hooks/useCompetitorAnalysis";
import { useBusinessSelector } from "@/hooks/useBusinessSelector";
import { Competitor } from "@/types/tools";
import BusinessSelector from "./BusinessSelector";
import CompetitorForm from "./CompetitorForm";
import CompetitorChart from "./CompetitorChart";
import SaveButton from "./SaveButton";
import LoadingState from "./LoadingState";
import EmptyBusinessState from "./EmptyBusinessState";

interface CompetitorAnalyzerProps {
  initialBusinessId?: string;
}

const CompetitorAnalyzer = ({ initialBusinessId }: CompetitorAnalyzerProps = {}) => {
  const { businesses, selectedBusinessId, handleBusinessChange } = useBusinessSelector({
    initialBusinessId,
  });

  const {
    competitors,
    setCompetitors,
    loading,
    saving,
    saveCompetitorAnalysis
  } = useCompetitorAnalysis(selectedBusinessId);

  const [newCompetitor, setNewCompetitor] = useState<string>("");

  const handleCompetitorChange = (id: number, field: keyof Competitor, value: number | string) => {
    setCompetitors((prev) =>
      prev.map((comp) =>
        comp.id === id ? { ...comp, [field]: field === 'name' ? value : Number(value) } : comp
      )
    );
  };

  const addCompetitor = () => {
    if (!newCompetitor.trim()) return;
    
    const newId = Math.max(0, ...competitors.map((c) => c.id)) + 1;
    setCompetitors([
      ...competitors,
      {
        id: newId,
        name: newCompetitor,
        pricing: 5,
        quality: 5,
        marketing: 5,
        service: 5,
        innovation: 5
      }
    ]);
    setNewCompetitor("");
  };

  const removeCompetitor = (id: number) => {
    // لا يمكن حذف نشاطي التجاري (id: 1)
    if (id === 1) return;
    setCompetitors((prev) => prev.filter((comp) => comp.id !== id));
  };

  if (businesses.length === 0) {
    return <EmptyBusinessState />;
  }

  if (loading) {
    return <LoadingState />;
  }

  return (
    <div className="space-y-4">
      <BusinessSelector 
        businesses={businesses}
        selectedBusinessId={selectedBusinessId}
        handleBusinessChange={handleBusinessChange}
      />

      <div className="flex justify-end">
        <SaveButton 
          saving={saving}
          onClick={saveCompetitorAnalysis}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="font-medium mb-2">المنافسين</h3>
          <CompetitorForm
            competitors={competitors}
            newCompetitor={newCompetitor}
            setNewCompetitor={setNewCompetitor}
            handleCompetitorChange={handleCompetitorChange}
            addCompetitor={addCompetitor}
            removeCompetitor={removeCompetitor}
          />
        </div>
        
        <div>
          <h3 className="font-medium mb-2">تحليل المنافسين</h3>
          <CompetitorChart competitors={competitors} />
        </div>
      </div>
    </div>
  );
};

export default CompetitorAnalyzer;
