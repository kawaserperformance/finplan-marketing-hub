
import React from 'react';
import { Button, ButtonProps } from "@/components/ui/button";
import { SaveIcon } from "lucide-react";

interface MarketingActionButtonProps extends ButtonProps {
  isLoading?: boolean;
  icon?: React.ReactNode;
  loadingText?: string;
  children: React.ReactNode;
}

const MarketingActionButton = ({ 
  isLoading = false, 
  icon, 
  loadingText = "جاري الحفظ...",
  children,
  ...props 
}: MarketingActionButtonProps) => {
  return (
    <Button 
      {...props} 
      disabled={isLoading || props.disabled} 
      className={`relative overflow-hidden transition-all ${props.className}`}
    >
      <span className={`flex items-center gap-2 ${isLoading ? 'invisible' : ''}`}>
        {icon && <span className="mr-1">{icon}</span>}
        {children}
      </span>
      
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center gap-2">
          <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-current"></div>
          {loadingText}
        </span>
      )}
    </Button>
  );
};

export const SaveButton = ({ isLoading, ...props }: Omit<MarketingActionButtonProps, 'icon'>) => {
  return (
    <MarketingActionButton
      icon={<SaveIcon className="h-4 w-4" />}
      isLoading={isLoading}
      loadingText="جاري الحفظ..."
      {...props}
    />
  );
};

export default MarketingActionButton;
