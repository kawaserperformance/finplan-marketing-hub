
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";
import { BusinessParametersFormData, ValidationErrors } from "./types";
import ParameterInput from "./ParameterInput";

interface ProfitabilityParametersCardProps {
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  updateFormData: (name: keyof BusinessParametersFormData, value: number) => void;
}

const ProfitabilityParametersCard: React.FC<ProfitabilityParametersCardProps> = ({
  formData,
  errors,
  updateFormData
}) => {
  return (
    <Card className="shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-card to-muted/10">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Settings className="h-5 w-5 text-primary" />
          <CardTitle>معلمات الربحية والاستثمار</CardTitle>
        </div>
        <CardDescription>
          تحديد معلمات الربحية والاستثمار والتكاليف المتغيرة
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <ParameterInput
          id="profit_margin_percentage"
          label="نسبة هامش الربح (%)"
          tooltip="النسبة المئوية للربح المستهدف من سعر البيع"
          value={formData.profit_margin_percentage}
          error={errors.profit_margin_percentage}
          onChange={updateFormData}
        />
        
        <ParameterInput
          id="variable_cost_percentage"
          label="نسبة التكاليف المتغيرة (%)"
          tooltip="نسبة التكاليف التي تتغير مع حجم المبيعات مثل العمولات"
          value={formData.variable_cost_percentage}
          error={errors.variable_cost_percentage}
          onChange={updateFormData}
        />
        
        <ParameterInput
          id="initial_investment"
          label="الاستثمار الأولي (ريال)"
          tooltip="رأس المال المستثمر لبدء النشاط التجاري"
          value={formData.initial_investment}
          error={errors.initial_investment}
          onChange={updateFormData}
        />
      </CardContent>
    </Card>
  );
};

export default ProfitabilityParametersCard;
