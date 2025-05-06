
import React from "react";
import { Card, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle, Save } from "lucide-react";

interface SaveParametersCardProps {
  saving: boolean;
  hasErrors: boolean;
  showSuccess: boolean;
  onSave: () => Promise<void>;
}

const SaveParametersCard: React.FC<SaveParametersCardProps> = ({ 
  saving, 
  hasErrors, 
  showSuccess, 
  onSave 
}) => (
  <Card className="mt-6">
    <CardFooter className="flex justify-between pt-6">
      <div className="flex items-center">
        {hasErrors ? (
          <div className="flex items-center text-amber-600">
            <AlertTriangle className="h-5 w-5 mr-1" />
            <span>الرجاء تصحيح الأخطاء قبل حفظ المعلمات</span>
          </div>
        ) : showSuccess ? (
          <div className="flex items-center text-green-600">
            <CheckCircle className="h-5 w-5 mr-1" />
            <span>تم حفظ المعلمات بنجاح</span>
          </div>
        ) : (
          <span className="text-sm text-muted-foreground">
            يتم حفظ التغييرات تلقائيًا بعد 5 ثوانٍ من التوقف عن الكتابة
          </span>
        )}
      </div>
      <Button 
        onClick={onSave} 
        disabled={saving || hasErrors} 
        className="bg-primary text-white"
      >
        {saving ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white ml-2"></div>
            جاري الحفظ...
          </>
        ) : (
          <>
            <Save className="h-4 w-4 ml-2" />
            حفظ المعلمات
          </>
        )}
      </Button>
    </CardFooter>
  </Card>
);

export default SaveParametersCard;
