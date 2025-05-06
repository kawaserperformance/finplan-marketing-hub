
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface BusinessSelectorProps {
  businesses: {id: string, name: string}[];
  selectedBusinessId: string;
  onBusinessChange: (businessId: string) => void;
}

const BusinessSelector = ({ 
  businesses, 
  selectedBusinessId, 
  onBusinessChange 
}: BusinessSelectorProps) => {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle>اختر النشاط التجاري</CardTitle>
        <CardDescription>
          اختر النشاط التجاري لعرض وإدارة استراتيجية التسويق
        </CardDescription>
      </CardHeader>
      <CardContent>
        <select
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          value={selectedBusinessId}
          onChange={(e) => onBusinessChange(e.target.value)}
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
