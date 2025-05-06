
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const MarketingEmptyState = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>لا يوجد أعمال تجارية</CardTitle>
        <CardDescription>
          لا يمكنك إضافة استراتيجية تسويق حتى تقوم بإنشاء نشاط تجاري أولاً
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild>
          <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
        </Button>
      </CardContent>
    </Card>
  );
};

export default MarketingEmptyState;
