
import React from 'react';
import { CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookMarked } from "lucide-react";

const StrategyHeader = () => {
  return (
    <CardHeader>
      <div className="flex items-center space-x-2 space-x-reverse">
        <BookMarked className="h-5 w-5 text-primary" />
        <CardTitle>مقارنة استراتيجيات التسويق</CardTitle>
      </div>
      <CardDescription>
        مقارنة بين استراتيجيات تسويقية مختلفة لتحديد الأنسب لنشاطك التجاري
      </CardDescription>
    </CardHeader>
  );
};

export default StrategyHeader;
