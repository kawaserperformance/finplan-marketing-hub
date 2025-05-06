
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wand2, Copy, RotateCcw, Sparkles } from "lucide-react";
import { BusinessParametersFormData } from "@/hooks/useBusinessParametersForm";
import { toast } from "sonner";

interface ParameterPreset {
  name: string;
  description: string;
  params: Partial<BusinessParametersFormData>;
}

interface ParameterPresetsProps {
  formData: BusinessParametersFormData;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  activeTab: string;
}

const basicPresets: ParameterPreset[] = [
  {
    name: "مبتدئ - هامش ربح منخفض",
    description: "نموذج عمل بهامش ربح منخفض وحجم مبيعات مرتفع",
    params: {
      profit_margin_percentage: 15,
      variable_cost_percentage: 5,
      monthly_units: 500
    }
  },
  {
    name: "متوسط - متوازن",
    description: "توازن بين هامش الربح وحجم المبيعات",
    params: {
      profit_margin_percentage: 30,
      variable_cost_percentage: 10,
      monthly_units: 250
    }
  },
  {
    name: "متقدم - هامش ربح مرتفع",
    description: "نموذج عمل بهامش ربح مرتفع وحجم مبيعات منخفض",
    params: {
      profit_margin_percentage: 50,
      variable_cost_percentage: 15,
      monthly_units: 100
    }
  }
];

const marketingPresets: ParameterPreset[] = [
  {
    name: "عمل جديد - بناء الوعي",
    description: "تركيز على بناء الوعي بالعلامة التجارية",
    params: {
      tofu_percentage: 60,
      mofu_percentage: 30,
      bofu_percentage: 10
    }
  },
  {
    name: "عمل متوسط - تنمية العلاقات",
    description: "تركيز على تنمية العلاقات مع العملاء المحتملين",
    params: {
      tofu_percentage: 30,
      mofu_percentage: 50,
      bofu_percentage: 20
    }
  },
  {
    name: "عمل ناضج - تحويل العملاء",
    description: "تركيز على تحويل العملاء المحتملين إلى عملاء فعليين",
    params: {
      tofu_percentage: 20,
      mofu_percentage: 30,
      bofu_percentage: 50
    }
  }
];

export const ParameterPresets = ({ formData, setFormData, activeTab }: ParameterPresetsProps) => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulatedFormData, setSimulatedFormData] = useState<BusinessParametersFormData | null>(null);
  
  const presets = activeTab === "basic" ? basicPresets : marketingPresets;
  
  const applyPreset = (preset: ParameterPreset) => {
    const newFormData = { ...formData, ...preset.params };
    setFormData(newFormData);
    toast.success(`تم تطبيق النموذج: ${preset.name}`);
  };
  
  const resetToDefaults = () => {
    // Reset values based on active tab
    if (activeTab === "basic") {
      setFormData(prevData => ({
        ...prevData,
        monthly_units: 0,
        unit_direct_cost: 0,
        monthly_fixed_cost: 0,
        profit_margin_percentage: 0,
        variable_cost_percentage: 0,
        initial_investment: 0,
      }));
    } else {
      setFormData(prevData => ({
        ...prevData,
        tofu_percentage: 40,
        mofu_percentage: 30,
        bofu_percentage: 30,
      }));
    }
    toast.info("تم إعادة تعيين القيم إلى الإعدادات الافتراضية");
  };
  
  const startSimulation = () => {
    setSimulatedFormData(formData);
    
    // Simulate changes based on business growth
    if (activeTab === "basic") {
      setFormData(prevData => ({
        ...prevData,
        monthly_units: Math.round(prevData.monthly_units * 1.2), // 20% growth in units sold
        unit_direct_cost: Math.round(prevData.unit_direct_cost * 0.9), // 10% reduction in costs due to scale
        profit_margin_percentage: Math.min(50, prevData.profit_margin_percentage + 5) // 5% increase in margin
      }));
    } else {
      // For marketing, shift focus more towards bottom of funnel as business matures
      setFormData(prevData => ({
        ...prevData,
        tofu_percentage: Math.max(20, prevData.tofu_percentage - 10),
        mofu_percentage: prevData.mofu_percentage,
        bofu_percentage: Math.min(60, prevData.bofu_percentage + 10)
      }));
    }
    
    setIsSimulating(true);
    toast.success("تم تشغيل المحاكاة: سيناريو النمو");
  };
  
  const endSimulation = () => {
    if (simulatedFormData) {
      setFormData(simulatedFormData);
      setSimulatedFormData(null);
    }
    setIsSimulating(false);
    toast.info("تم إنهاء المحاكاة والعودة إلى القيم السابقة");
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Wand2 className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg">أدوات وقوالب جاهزة</CardTitle>
        </div>
        <CardDescription>
          استخدم القوالب الجاهزة لتسريع عملية إدخال المعلمات
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium mb-2">نماذج جاهزة:</h3>
            <div className="grid gap-2">
              {presets.map((preset, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="justify-start h-auto py-2 px-3"
                  onClick={() => applyPreset(preset)}
                >
                  <div className="text-right">
                    <div className="font-medium">{preset.name}</div>
                    <div className="text-xs text-muted-foreground">{preset.description}</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          <div className="border-t pt-3">
            <h3 className="text-sm font-medium mb-2">أدوات مساعدة:</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="justify-start"
                onClick={resetToDefaults}
              >
                <RotateCcw className="h-4 w-4 ml-2" />
                استعادة الافتراضية
              </Button>
              
              <Button
                variant="secondary"
                size="sm"
                className="justify-start"
                onClick={() => {
                  // Save form data to clipboard
                  const clipboardData = JSON.stringify(formData);
                  navigator.clipboard.writeText(clipboardData);
                  toast.success("تم نسخ المعلمات إلى الحافظة");
                }}
              >
                <Copy className="h-4 w-4 ml-2" />
                نسخ المعلمات
              </Button>
            </div>
          </div>

          <div className="border-t pt-3">
            <h3 className="text-sm font-medium mb-2">محاكاة السيناريوهات:</h3>
            
            {isSimulating ? (
              <>
                <div className="p-2 mb-2 text-xs bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-200 rounded-md">
                  أنت الآن في وضع المحاكاة. التغييرات لن يتم حفظها حتى تنهي المحاكاة.
                </div>
              
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={endSimulation}
                >
                  إنهاء المحاكاة والعودة إلى القيم السابقة
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={startSimulation}
              >
                <Sparkles className="h-4 w-4 ml-2" />
                محاكاة سيناريو النمو
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ParameterPresets;
