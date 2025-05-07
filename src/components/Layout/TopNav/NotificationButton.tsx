
import React from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface NotificationButtonProps {
  count?: number;
}

const NotificationButton: React.FC<NotificationButtonProps> = ({ count = 0 }) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full relative hover:bg-muted transition-all duration-300"
          >
            <Bell className="h-5 w-5" />
            {count > 0 && (
              <Badge 
                className="absolute -top-1 -left-1 h-5 w-5 p-0 flex items-center justify-center bg-primary text-xs"
              >
                {count}
              </Badge>
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>الإشعارات</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default NotificationButton;
