
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign } from "lucide-react";

export interface BusinessSelectorProps {
  businesses: { id: string, name: string }[];
  selectedBusinessId: string;
  onSelect: (businessId: string) => void;
  titleText?: string;
  descriptionText?: string;
}

const BusinessSelector = ({ 
  businesses, 
  selectedBusinessId, 
  onSelect,
  titleText = "اختر النشاط التجاري",
  descriptionText = "اختر النشاط التجاري لعرض وإدارة بيانات الخطة المالية"
}: BusinessSelectorProps) => {
  return (
    <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center">
          <DollarSign className="h-5 w-5 text-primary mr-2" />
          {titleText}
        </CardTitle>
        <CardDescription className="text-base">
          {descriptionText}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <select
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          value={selectedBusinessId}
          onChange={(e) => onSelect(e.target.value)}
        >
          {businesses.map((business) => (
            <option key={business.id} value={business.id}>
              {business.name}
            </option>
          ))}
        </select>
      </CardContent>
    </Card>
  );
};

export default BusinessSelector;
