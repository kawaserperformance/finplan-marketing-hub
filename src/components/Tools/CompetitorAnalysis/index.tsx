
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
import { Business } from '@/types/business';

interface CompetitorFormData {
  name: string;
  pricing: number;
  quality: number;
  marketing: number;
  innovation: number;
  customerService: number;
}

const CompetitorAnalysis = () => {
  const { user } = useAuth();
  const { businesses, loading: loadingBusinesses } = useBusinesses();
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  
  const { 
    competitors, 
    setCompetitors,
    loading,
    saving,
    saveCompetitorAnalysis
  } = useCompetitorAnalysis(selectedBusinessId);

  const [competitorData, setCompetitorData] = useState<CompetitorFormData>({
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

      // Add the new competitor to the list
      const newCompetitor = {
        id: Math.floor(Math.random() * 10000),
        name: competitorData.name,
        pricing: competitorData.pricing,
        quality: competitorData.quality,
        marketing: competitorData.marketing,
        service: competitorData.customerService,
        innovation: competitorData.innovation
      };
      
      setCompetitors([...competitors, newCompetitor]);
      
      // Save all competitors - don't check return value, just await the promise
      await saveCompetitorAnalysis();
      
      // Reset form after successful save
      setCompetitorData({
        name: '',
        pricing: 0,
        quality: 0,
        marketing: 0,
        innovation: 0,
        customerService: 0
      });
      toast.success('تم حفظ بيانات المنافس بنجاح');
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

  // Map to simplified business type for BusinessSelector
  const businessOptions = businesses.map(b => ({ 
    id: b.id, 
    name: b.name,
    user_id: b.user_id // Add the required user_id property
  }));

  return (
    <Card className="border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle>تحليل المنافسين</CardTitle>
        <BusinessSelector 
          businesses={businessOptions}
          selectedBusinessId={selectedBusinessId}
          onSelectBusiness={handleBusinessChange}
        />
      </CardHeader>
      <CardContent className="space-y-8">
        <CompetitorForm 
          competitors={[]}
          competitor={competitorData}
          onChange={setCompetitorData}
        />
        
        <SaveButton 
          onClick={handleSave} 
        />

        <CompetitorChart competitors={competitors} />
      </CardContent>
    </Card>
  );
};

export default CompetitorAnalysis;
