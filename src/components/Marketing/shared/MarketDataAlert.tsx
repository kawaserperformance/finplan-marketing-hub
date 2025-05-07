
import React from 'react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";

export interface MarketDataAlertProps {
  marketData: {
    market_size?: number;
    market_share?: number;
    target_market?: string;
    competitors?: string;
  };
  title?: string;
  className?: string;
}

const MarketDataAlert = ({ marketData, title = "معلومات السوق", className }: MarketDataAlertProps) => {
  if (!marketData || (!marketData.market_size && !marketData.market_share)) {
    return null;
  }
  
  return (
    <Alert className={`mb-4 bg-blue-50 ${className || ''}`}>
      <InfoIcon className="h-4 w-4" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="text-sm">
        يستهدف التسويق سوق بحجم {marketData.market_size?.toLocaleString() || 'غير محدد'} ريال، 
        مع حصة سوقية حالية {marketData.market_share || 0}%. 
        {marketData.target_market && (
          <span> السوق المستهدف: {marketData.target_market}</span>
        )}
      </AlertDescription>
    </Alert>
  );
};

export default MarketDataAlert;
