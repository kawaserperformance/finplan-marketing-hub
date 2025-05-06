
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBusinessSelector } from '@/hooks/useBusinessSelector';
import BusinessSelector from '@/components/shared/BusinessSelector';

interface MarketBusinessSelectorProps {
  selectedBusinessId: string;
  setSelectedBusinessId: (id: string) => void;
  loading: boolean;
}

const MarketBusinessSelector = ({
  selectedBusinessId,
  setSelectedBusinessId,
  loading
}: MarketBusinessSelectorProps) => {
  const { businesses } = useBusinessSelector({ 
    onBusinessChange: setSelectedBusinessId 
  });

  if (businesses.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>لا يوجد أعمال تجارية</CardTitle>
          <CardDescription>
            لا يمكنك إضافة بيانات السوق حتى تقوم بإنشاء نشاط تجاري أولاً
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <BusinessSelector
      businesses={businesses}
      selectedBusinessId={selectedBusinessId}
      onBusinessChange={setSelectedBusinessId}
      titleText="اختر النشاط التجاري"
      descriptionText="اختر النشاط التجاري لعرض وإدارة بيانات السوق المستهدف"
      icon="market"
    />
  );
};

export default MarketBusinessSelector;
