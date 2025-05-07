
import React, { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, AlertCircle, Circle } from "lucide-react";
import { BusinessParametersFormData, ValidationErrors } from "@/hooks/useBusinessParametersForm";

interface ParameterProgressProps {
  formData: BusinessParametersFormData;
  errors: ValidationErrors;
  activeTab: string;
}

export const ParameterProgress = ({ formData, errors, activeTab }: ParameterProgressProps) => {
  const basicParams = useMemo(() => [
    {
      name: 'monthly_units',
      label: 'عدد الوحدات الشهرية',
      isComplete: formData.monthly_units > 0,
      hasError: !!errors.monthly_units
    },
    {
      name: 'unit_direct_cost',
      label: 'تكلفة الوحدة المباشرة',
      isComplete: formData.unit_direct_cost > 0,
      hasError: !!errors.unit_direct_cost
    },
    {
      name: 'monthly_fixed_cost',
      label: 'التكاليف الثابتة الشهرية',
      isComplete: formData.monthly_fixed_cost > 0,
      hasError: !!errors.monthly_fixed_cost
    },
    {
      name: 'profit_margin_percentage',
      label: 'نسبة هامش الربح',
      isComplete: formData.profit_margin_percentage > 0,
      hasError: !!errors.profit_margin_percentage
    },
    {
      name: 'variable_cost_percentage',
      label: 'نسبة التكاليف المتغيرة',
      isComplete: formData.variable_cost_percentage > 0,
      hasError: !!errors.variable_cost_percentage
    },
    {
      name: 'initial_investment',
      label: 'الاستثمار الأولي',
      isComplete: formData.initial_investment > 0,
      hasError: !!errors.initial_investment
    }
  ], [formData, errors]);
  
  const marketingParams = useMemo(() => [
    {
      name: 'tofu_percentage',
      label: 'نسبة أعلى القمع',
      isComplete: true, // Always has a value
      hasError: !!errors.tofu_percentage
    },
    {
      name: 'mofu_percentage',
      label: 'نسبة منتصف القمع',
      isComplete: true, // Always has a value
      hasError: !!errors.mofu_percentage
    },
    {
      name: 'bofu_percentage',
      label: 'نسبة أسفل القمع',
      isComplete: true, // Always has a value
      hasError: !!errors.bofu_percentage
    }
  ], [formData, errors]);

  const params = activeTab === "basic" ? basicParams : marketingParams;
  
  const completionPercentage = useMemo(() => {
    const completed = params.filter(param => param.isComplete).length;
    return Math.round((completed / params.length) * 100);
  }, [params]);
  
  const hasErrors = useMemo(() => {
    return params.some(param => param.hasError);
  }, [params]);
  
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">تقدم المعلمات</CardTitle>
          <div className="flex items-center">
            {hasErrors ? (
              <>
                <AlertCircle className="h-5 w-5 text-red-500 ml-1" />
                <span className="text-sm text-red-500">يوجد أخطاء</span>
              </>
            ) : completionPercentage === 100 ? (
              <>
                <CheckCircle className="h-5 w-5 text-green-500 ml-1" />
                <span className="text-sm text-green-500">مكتمل</span>
              </>
            ) : (
              <>
                <span className="text-sm">{completionPercentage}%</span>
              </>
            )}
          </div>
        </div>
        <CardDescription>
          تتبع تقدم إدخال معلمات {activeTab === "basic" ? "التكاليف والربحية" : "التسويق"}
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-2">
        <Progress value={completionPercentage} className="h-2 mb-4" />
        
        <div className="space-y-2">
          {params.map(param => (
            <div key={param.name} className="flex items-center">
              {param.hasError ? (
                <AlertCircle className="h-5 w-5 text-red-500 ml-2" />
              ) : param.isComplete ? (
                <CheckCircle className="h-5 w-5 text-green-500 ml-2" />
              ) : (
                <Circle className="h-5 w-5 text-gray-300 ml-2" />
              )}
              <span 
                className={`text-sm ${param.hasError ? 'text-red-500' : param.isComplete ? 'text-muted-foreground' : 'text-muted-foreground opacity-70'}`}
              >
                {param.label}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ParameterProgress;
