
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useCompetitorAnalysis } from '@/hooks/useCompetitorAnalysis';
import CompetitorForm from './CompetitorForm';
import CompetitorChart from './CompetitorChart';
import BusinessSelector from './BusinessSelector';
import SaveButton from './SaveButton';
import EmptyBusinessState from './EmptyBusinessState';
import LoadingState from './LoadingState';
import { useBusinesses } from '@/contexts/BusinessesContext';
import { toast } from 'sonner';

const CompetitorAnalysis = () => {
  const { user } = useAuth();
  const { businesses, loading: loadingBusinesses } = useBusinesses();
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  
  const { 
    competitors, 
    saveCompetitor,
    loading,
    error
  } = useCompetitorAnalysis(selectedBusinessId);

  const [competitorData, setCompetitorData] = useState({
    name: '',
    pricing: 0,
    quality: 0,
    marketing: 0,
    innovation: 0,
    customerService: 0
  });

  useEffect(() => {
    if (businesses.length > 0 && !selectedBusinessId) {
      setSelectedBusinessId(businesses[0].id);
    }
  }, [businesses, selectedBusinessId]);

  const handleBusinessChange = (id: string) => {
    setSelectedBusinessId(id);
  };

  const handleSave = async () => {
    try {
      if (!competitorData.name.trim()) {
        toast.error('يرجى إدخال اسم المنافس');
        return;
      }

      const result = await saveCompetitor({
        name: competitorData.name,
        data: {
          pricing: competitorData.pricing,
          quality: competitorData.quality,
          marketing: competitorData.marketing,
          innovation: competitorData.innovation,
          customerService: competitorData.customerService
        }
      });

      if (result) {
        setCompetitorData({
          name: '',
          pricing: 0,
          quality: 0,
          marketing: 0,
          innovation: 0,
          customerService: 0
        });
        toast.success('تم حفظ بيانات المنافس بنجاح');
      }
    } catch (err) {
      console.error('حدث خطأ أثناء حفظ بيانات المنافس:', err);
      toast.error('فشل حفظ بيانات المنافس');
    }
  };

  if (loadingBusinesses) {
    return <LoadingState />;
  }

  if (businesses.length === 0) {
    return <EmptyBusinessState />;
  }

  return (
    <Card className="border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle>تحليل المنافسين</CardTitle>
        <BusinessSelector 
          businesses={businesses.map(b => ({ id: b.id, name: b.name }))}
          selectedBusinessId={selectedBusinessId}
          onSelectBusiness={handleBusinessChange}
        />
      </CardHeader>
      <CardContent className="space-y-8">
        <CompetitorForm 
          competitor={competitorData}
          onChange={setCompetitorData}
        />
        
        <SaveButton onClick={handleSave} loading={loading} />

        <CompetitorChart competitors={competitors} />
      </CardContent>
    </Card>
  );
};

export default CompetitorAnalysis;
