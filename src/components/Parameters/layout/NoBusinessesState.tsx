
import React from "react";
import { Card, CardHeader, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const NoBusinessesState = () => (
  <Card>
    <CardHeader>
      <CardTitle>لا يوجد أعمال تجارية</CardTitle>
      <CardDescription>
        لا يمكنك إضافة معلمات حسابية حتى تقوم بإنشاء نشاط تجاري أولاً
      </CardDescription>
    </CardHeader>
    <CardContent>
      <Button asChild>
        <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
      </Button>
    </CardContent>
  </Card>
);

export default NoBusinessesState;
