
import React from "react";
import { Calculator, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ParametersHeader: React.FC = () => {
  const navigate = useNavigate();
  
  const handleBack = () => {
    navigate('/dashboard');
  };
  
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex flex-col">
        <h1 className="text-2xl font-bold flex items-center">
          <Calculator className="h-6 w-6 ml-2 text-primary" />
          المعلمات الحسابية
        </h1>
        <p className="text-muted-foreground mt-1">
          تعديل وتحليل المعلمات الحسابية للنشاط التجاري
        </p>
      </div>
      <Button
        variant="outline"
        onClick={handleBack}
        className="flex items-center gap-2 hover:bg-muted transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        العودة للوحة التحكم
      </Button>
    </div>
  );
};

export default ParametersHeader;
