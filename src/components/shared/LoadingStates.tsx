
import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface LoadingContainerProps {
  loading: boolean;
  children: React.ReactNode;
  loadingText?: string;
}

export const LoadingContainer = ({ loading, children, loadingText = "جاري التحميل..." }: LoadingContainerProps) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center w-full py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
        <p className="text-sm text-muted-foreground">{loadingText}</p>
      </div>
    );
  }

  return <>{children}</>;
};

interface ErrorMessageProps {
  message: string;
  className?: string;
  onRetry?: () => void;
}

export const ErrorMessage = ({ message, className = "", onRetry }: ErrorMessageProps) => (
  <div className={`flex items-center p-4 rounded-md bg-red-50 border border-red-200 ${className}`}>
    <AlertTriangle className="h-5 w-5 text-red-500 ml-2" />
    <div className="flex-1">
      <p className="text-red-700">{message}</p>
    </div>
    {onRetry && (
      <button 
        onClick={onRetry} 
        className="text-sm font-medium px-3 py-1 rounded-md bg-white border border-red-300 text-red-600 hover:bg-red-50"
      >
        إعادة المحاولة
      </button>
    )}
  </div>
);

interface EmptyStateProps {
  title: string;
  message: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const EmptyState = ({ title, message, icon, action }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center text-center p-8 rounded-lg border border-dashed border-gray-300 bg-gray-50/50">
    {icon && <div className="mb-4">{icon}</div>}
    <h3 className="text-lg font-medium mb-2">{title}</h3>
    <p className="text-muted-foreground mb-4">{message}</p>
    {action}
  </div>
);
