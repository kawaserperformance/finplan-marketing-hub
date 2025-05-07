
import React from "react";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";

interface SaveButtonProps {
  saving: boolean;
  onClick: () => void;
}

const SaveButton = ({ saving, onClick }: SaveButtonProps) => {
  return (
    <Button onClick={onClick} disabled={saving} className="mb-4">
      {saving ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white me-2"></div>
          جاري الحفظ...
        </>
      ) : (
        <>
          <Save className="h-4 w-4 me-2" />
          حفظ التحليل
        </>
      )}
    </Button>
  );
};

export default SaveButton;
