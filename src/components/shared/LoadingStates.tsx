
import React from 'react';
import { AlertTriangle } from 'lucide-react';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { Skeleton } from '@/components/ui/skeleton';

interface LoadingContainerProps {
  loading: boolean;
  children?: React.ReactNode; // Make children optional
  loadingText?: string;
  showSkeleton?: boolean;
  skeletonHeight?: string;
}

export const LoadingContainer = ({ 
  loading, 
  children, 
  loadingText = "جاري التحميل...", 
  showSkeleton = false,
  skeletonHeight = "h-64"
}: LoadingContainerProps) => {
  if (loading) {
    if (showSkeleton) {
      return (
        <div className={`w-full ${skeletonHeight} flex flex-col gap-4 p-4`}>
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-32 w-full" />
          <div className="flex gap-2 mt-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-4 w-1/3" />
          </div>
          <Skeleton className="h-24 w-full" />
        </div>
      );
    }
    
    return (
      <div className="flex flex-col items-center justify-center w-full py-12">
        <LoadingSpinner size="large" className="mb-4" />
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
