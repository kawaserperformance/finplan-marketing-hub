
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const EmptyBusinessState = () => {
  return (
    <Card className="border-2 border-dashed">
      <CardHeader>
        <CardTitle className="text-xl">لا يوجد أعمال تجارية</CardTitle>
        <CardDescription className="text-base">
          لا يمكنك إضافة بيانات الخطة المالية حتى تقوم بإنشاء نشاط تجاري أولاً
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-6">
        <Button asChild className="bg-primary hover:bg-primary/90">
          <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
        </Button>
      </CardContent>
    </Card>
  );
};

export default EmptyBusinessState;
