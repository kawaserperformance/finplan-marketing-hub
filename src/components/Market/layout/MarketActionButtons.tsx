
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardFooter } from "@/components/ui/card";

interface MarketActionButtonsProps {
  saving: boolean;
  handleSave: () => void;
  refetchTrends: () => Promise<void>;
  trendLoading: boolean;
}

const MarketActionButtons = ({
  saving,
  handleSave,
  refetchTrends,
  trendLoading
}: MarketActionButtonsProps) => (
  <Card>
    <CardFooter className="flex justify-between pt-6">
      <Button 
        variant="outline" 
        onClick={refetchTrends} 
        disabled={trendLoading}
        className="text-primary border-primary hover:bg-primary/10"
      >
        تحديث بيانات السوق
      </Button>
      <Button onClick={handleSave} disabled={saving} className="bg-primary text-white">
        {saving ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white ml-2"></div>
            جاري الحفظ...
          </>
        ) : (
          'حفظ بيانات السوق'
        )}
      </Button>
    </CardFooter>
  </Card>
);

export default MarketActionButtons;
