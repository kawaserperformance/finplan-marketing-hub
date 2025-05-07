
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle, Save, RefreshCw } from "lucide-react";

interface SaveParametersCardProps {
  saving: boolean;
  hasErrors: boolean;
  showSuccess: boolean;
  hasUnsavedChanges?: boolean;
  onSave: () => Promise<void>;
}

const SaveParametersCard: React.FC<SaveParametersCardProps> = ({ 
  saving, 
  hasErrors, 
  showSuccess, 
  hasUnsavedChanges = false,
  onSave 
}) => (
  <Card className="border-2 border-dashed border-primary/30 bg-muted/10 shadow-md hover:shadow-lg transition-all">
    <CardHeader className="pb-0">
      <CardTitle className="text-lg font-semibold flex items-center">
        <Save className="h-5 w-5 mr-2 text-primary" />
        حفظ المعلمات الحسابية
      </CardTitle>
    </CardHeader>
    <CardContent className="flex flex-col sm:flex-row sm:justify-between gap-4 pt-4">
      <div className="flex items-center">
        {hasErrors ? (
          <div className="flex items-center text-amber-600 bg-amber-50 dark:bg-amber-900/20 px-3 py-2 rounded-md">
            <AlertTriangle className="h-5 w-5 ml-2 animate-pulse" />
            <span>الرجاء تصحيح الأخطاء قبل حفظ المعلمات</span>
          </div>
        ) : showSuccess ? (
          <div className="flex items-center text-green-600 bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-md animate-scale-in">
            <CheckCircle className="h-5 w-5 ml-2" />
            <span>تم حفظ المعلمات بنجاح</span>
          </div>
        ) : hasUnsavedChanges ? (
          <div className="flex items-center text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-3 py-2 rounded-md">
            <RefreshCw className="h-5 w-5 ml-2 animate-spin" />
            <span>هناك تغييرات لم يتم حفظها</span>
          </div>
        ) : (
          <span className="text-sm text-muted-foreground bg-muted/50 px-3 py-2 rounded-md">
            يتم حفظ التغييرات تلقائيًا بعد ثانيتين من التوقف عن الكتابة
          </span>
        )}
      </div>
      <Button 
        onClick={onSave} 
        disabled={saving || hasErrors} 
        className="bg-primary text-white self-end sm:self-auto w-full sm:w-auto hover:bg-primary/90 transition-all shadow-sm"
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
    </CardContent>
  </Card>
);

export default SaveParametersCard;
