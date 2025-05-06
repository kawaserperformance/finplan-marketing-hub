
import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const LoadingSpinner = ({ size = 'md', className = '' }: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8'
  };
  
  return (
    <div className={`animate-spin rounded-full border-t-2 border-b-2 border-primary ${sizeClasses[size]} ${className}`}></div>
  );
};

interface LoadingContainerProps {
  loading: boolean;
  children: React.ReactNode;
  height?: string;
  loadingText?: string;
}

export const LoadingContainer = ({ 
  loading, 
  children, 
  height = 'h-64',
  loadingText 
}: LoadingContainerProps) => {
  if (loading) {
    return (
      <div className={`flex flex-col items-center justify-center ${height} p-4`}>
        <LoadingSpinner size="lg" />
        {loadingText && <p className="mt-2 text-muted-foreground">{loadingText}</p>}
      </div>
    );
  }
  
  return <>{children}</>;
};

interface ErrorMessageProps {
  message: string | null;
  className?: string;
}

export const ErrorMessage = ({ message, className = '' }: ErrorMessageProps) => {
  if (!message) return null;
  
  return (
    <div className={`bg-red-50 text-red-700 p-3 rounded-md border border-red-200 ${className}`}>
      {message}
    </div>
  );
};
