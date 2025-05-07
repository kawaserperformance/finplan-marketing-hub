
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator } from "lucide-react";
import { BusinessParametersFormData, ValidationErrors } from "./types";
import ParameterInput from "./ParameterInput";

interface CostParametersCardProps {
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  updateFormData: (name: keyof BusinessParametersFormData, value: number) => void;
}

const CostParametersCard: React.FC<CostParametersCardProps> = ({
  formData,
  errors,
  updateFormData
}) => {
  return (
    <Card className="shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-card to-muted/10">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Calculator className="h-5 w-5 text-primary" />
          <CardTitle>معلمات التكلفة والإنتاج</CardTitle>
        </div>
        <CardDescription>
          تحديد معلمات الإنتاج والتكاليف المباشرة
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <ParameterInput
          id="monthly_units"
          label="الوحدات الشهرية"
          tooltip="عدد الوحدات المتوقع إنتاجها أو بيعها شهرياً"
          value={formData.monthly_units}
          error={errors.monthly_units}
          onChange={updateFormData}
        />
        
        <ParameterInput
          id="unit_direct_cost"
          label="تكلفة الوحدة المباشرة (ريال)"
          tooltip="التكلفة المباشرة لإنتاج وحدة واحدة من المنتج أو تقديم الخدمة"
          value={formData.unit_direct_cost}
          error={errors.unit_direct_cost}
          onChange={updateFormData}
        />
        
        <ParameterInput
          id="monthly_fixed_cost"
          label="التكلفة الثابتة الشهرية (ريال)"
          tooltip="التكاليف الثابتة التي لا تتغير بتغير حجم الإنتاج مثل الإيجار والرواتب"
          value={formData.monthly_fixed_cost}
          error={errors.monthly_fixed_cost}
          onChange={updateFormData}
        />
      </CardContent>
    </Card>
  );
};

export default CostParametersCard;
