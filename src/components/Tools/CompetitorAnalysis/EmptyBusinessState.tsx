
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const EmptyBusinessState = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">لا توجد أعمال تجارية</CardTitle>
      </CardHeader>
      <CardContent className="text-center text-muted-foreground">
        يرجى إنشاء نشاط تجاري أولاً للبدء في استخدام محلل المنافسين
      </CardContent>
    </Card>
  );
};

export default EmptyBusinessState;
