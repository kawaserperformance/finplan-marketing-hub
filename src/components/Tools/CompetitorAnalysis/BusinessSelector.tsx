
import React from "react";
import { Label } from "@/components/ui/label";
import { Business } from "@/types/business";

interface BusinessSelectorProps {
  businesses: Business[];
  selectedBusinessId: string;
  handleBusinessChange: (businessId: string) => void;
}

const BusinessSelector = ({ businesses, selectedBusinessId, handleBusinessChange }: BusinessSelectorProps) => {
  if (businesses.length <= 1) {
    return null;
  }
  
  return (
    <div className="mb-4">
      <Label htmlFor="business-selector">اختر النشاط التجاري</Label>
      <select
        id="business-selector"
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"
        value={selectedBusinessId}
        onChange={(e) => handleBusinessChange(e.target.value)}
      >
        {businesses.map(business => (
          <option key={business.id} value={business.id}>
            {business.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default BusinessSelector;
