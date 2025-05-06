
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, DollarSign, Icon } from "lucide-react";

export interface BusinessSelectorIcon {
  icon: 'marketing' | 'financial' | 'market' | 'products' | 'analytics';
}

export interface BusinessSelectorProps {
  businesses: { id: string, name: string }[];
  selectedBusinessId: string;
  onBusinessChange: (businessId: string) => void;
  titleText?: string;
  descriptionText?: string;
  icon?: BusinessSelectorIcon['icon'];
}

const BusinessSelector = ({
  businesses,
  selectedBusinessId,
  onBusinessChange,
  titleText = "اختر النشاط التجاري",
  descriptionText = "اختر النشاط التجاري",
  icon = 'marketing'
}: BusinessSelectorProps) => {
  // Map of icons for different sections
  const icons: Record<BusinessSelectorIcon['icon'], React.ReactNode> = {
    marketing: <LineChart className="h-5 w-5 text-primary mr-2" />,
    financial: <DollarSign className="h-5 w-5 text-primary mr-2" />,
    market: <LineChart className="h-5 w-5 text-primary mr-2" />,  // Using LineChart as placeholder
    products: <LineChart className="h-5 w-5 text-primary mr-2" />, // Using LineChart as placeholder
    analytics: <LineChart className="h-5 w-5 text-primary mr-2" /> // Using LineChart as placeholder
  };

  return (
    <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center">
          {icons[icon]}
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
