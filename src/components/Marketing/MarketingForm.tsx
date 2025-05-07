
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, LineChart } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import BudgetInput from './BudgetInput';
import AdCostInput from './AdCostInput';
import BudgetDerivedInfo from './BudgetDerivedInfo';

interface MarketingFormProps {
  budget: number;
  adCostPercentage: number;
  onBudgetChange: (value: number) => void;
  onAdCostPercentageChange: (value: number) => void;
  onSave: () => void;
  saving: boolean;
  showSuccess: boolean;
}

export const MarketingForm = ({
  budget,
  adCostPercentage,
  onBudgetChange,
  onAdCostPercentageChange,
  onSave,
  saving,
  showSuccess,
}: MarketingFormProps) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <LineChart className="h-5 w-5 text-primary" />
          <CardTitle>استراتيجية التسويق</CardTitle>
        </div>
        <CardDescription>
          تخصيص ميزانية التسويق وتوزيع التكاليف
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BudgetInput 
            budget={budget}
            onBudgetChange={onBudgetChange}
          />
          
          <AdCostInput 
            adCostPercentage={adCostPercentage}
            onAdCostPercentageChange={onAdCostPercentageChange}
          />
        </div>
        
        <BudgetDerivedInfo 
          budget={budget}
          adCostPercentage={adCostPercentage}
        />
      </CardContent>
      
      <CardFooter className="flex flex-col space-y-4">
        {showSuccess && (
          <Alert className="w-full bg-green-50 border-green-200">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-600">
              تم حفظ استراتيجية التسويق بنجاح
            </AlertDescription>
          </Alert>
        )}
        
        <Button 
          className="w-full" 
          onClick={onSave} 
          disabled={saving}
        >
          {saving ? 'جاري الحفظ...' : 'حفظ استراتيجية التسويق'}
        </Button>
      </CardFooter>
    </Card>
  );
};
