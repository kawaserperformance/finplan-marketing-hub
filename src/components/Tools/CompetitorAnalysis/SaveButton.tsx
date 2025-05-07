
import React from 'react';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';

interface SaveButtonProps {
  onClick: () => Promise<void> | void;
  loading?: boolean;
}

const SaveButton = ({ onClick, loading = false }: SaveButtonProps) => {
  return (
    <div className="flex justify-center">
      <Button 
        onClick={onClick} 
        disabled={loading}
        className="gap-2"
      >
        {loading ? (
          <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full"></span>
        ) : (
          <Save className="h-4 w-4" />
        )}
        حفظ بيانات المنافس
      </Button>
    </div>
  );
};

export default SaveButton;
