
import React from 'react';
import { Alert, AlertDescription } from "@/components/ui/alert";
import { TrendingUp } from "lucide-react";

interface MarketDataAlertProps {
  marketData: any;
}

const MarketDataAlert = ({ marketData }: MarketDataAlertProps) => {
  return (
    <Alert className="bg-blue-50 mb-6">
      <TrendingUp className="h-4 w-4" />
      <AlertDescription className="text-sm">
        تكامل مع بيانات السوق: يستهدف التسويق سوقًا بحجم {marketData.market_size?.toLocaleString() || 'غير محدد'} ريال، 
        مع حصة سوقية حالية {marketData.market_share || 0}%.
      </AlertDescription>
    </Alert>
  );
};

export default MarketDataAlert;
