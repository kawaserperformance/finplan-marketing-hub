
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Business } from "../types";

interface BusinessSelectorProps {
  businesses: Business[];
  selectedBusinessId: string;
  onBusinessChange: (businessId: string) => void;
  onAddProductClick: () => void;
}

const BusinessSelector: React.FC<BusinessSelectorProps> = ({
  businesses,
  selectedBusinessId,
  onBusinessChange,
  onAddProductClick
}) => {
  return (
    <Card className="hover-lift">
      <CardHeader className="pb-3">
        <CardTitle className="text-gradient">اختر النشاط التجاري</CardTitle>
        <CardDescription>
          اختر النشاط التجاري لعرض وإدارة منتجاته وخدماته
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="col-span-2">
            <select
              className="input-standard"
              value={selectedBusinessId}
              onChange={(e) => onBusinessChange(e.target.value)}
            >
              {businesses.map((business) => (
                <option key={business.id} value={business.id}>
                  {business.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Button onClick={onAddProductClick} className="w-full bg-primary text-white hover-glow">
              <Plus className="ml-2 h-4 w-4" /> إضافة منتج/خدمة
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BusinessSelector;
