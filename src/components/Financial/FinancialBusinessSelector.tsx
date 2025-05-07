
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface FinancialBusinessSelectorProps {
  businesses: { id: string; name: string }[];
  selectedBusinessId: string;
  onSelect: (businessId: string) => void;
}

const FinancialBusinessSelector: React.FC<FinancialBusinessSelectorProps> = ({
  businesses,
  selectedBusinessId,
  onSelect
}) => {
  if (businesses.length === 0) {
    return null;
  }

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="mb-4">
          <Label htmlFor="business-select">اختر النشاط التجاري</Label>
          <Select 
            value={selectedBusinessId} 
            onValueChange={onSelect}
          >
            <SelectTrigger id="business-select">
              <SelectValue placeholder="اختر النشاط التجاري" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {businesses.map(business => (
                  <SelectItem key={business.id} value={business.id}>
                    {business.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
};

export default FinancialBusinessSelector;
