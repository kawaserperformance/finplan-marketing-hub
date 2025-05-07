
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const NoBusinessState: React.FC = () => {
  return (
    <Card className="hover-lift">
      <CardHeader>
        <CardTitle className="text-gradient">لا يوجد أعمال تجارية</CardTitle>
        <CardDescription>
          لا يمكنك إضافة منتجات أو خدمات حتى تقوم بإنشاء نشاط تجاري أولاً
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild className="btn-primary">
          <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
        </Button>
      </CardContent>
    </Card>
  );
};

export default NoBusinessState;
