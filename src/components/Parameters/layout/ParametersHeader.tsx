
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
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 animate-fade-in">
      <div className="flex flex-col">
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 text-primary-foreground">
          <Calculator className="h-6 w-6 text-primary" />
          المعلمات الحسابية
        </h1>
        <p className="text-muted-foreground mt-1">
          تعديل وتحليل المعلمات الحسابية للنشاط التجاري لتحسين الأداء المالي
        </p>
      </div>
      <Button
        variant="outline"
        onClick={handleBack}
        className="flex items-center gap-2 hover:bg-primary/10 transition-colors self-start md:self-center"
      >
        <ArrowLeft className="h-4 w-4" />
        العودة للوحة التحكم
      </Button>
    </div>
  );
};

export default ParametersHeader;
