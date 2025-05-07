
import React from 'react';
import { NavLink } from "react-router-dom";
import { LogOut } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { User } from '@supabase/supabase-js';
import { useIsMobile } from '@/hooks/use-mobile';

interface UserMenuProps {
  user: User | null;
  handleSignOut: () => void;
}

const UserMenu = ({ user, handleSignOut }: UserMenuProps) => {
  const isMobile = useIsMobile();
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm"
          className={`gap-2 text-sm truncate ${isMobile ? "max-w-[120px] px-1.5" : "max-w-[150px] px-2"}`}
        >
          {user?.user_metadata?.name || 'المستخدم'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-card border shadow-md">
        <DropdownMenuLabel>حسابك</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <NavLink to="/dashboard/settings" className="flex items-center gap-2">
            الإعدادات
          </NavLink>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          onClick={handleSignOut} 
          className="text-destructive hover:text-destructive flex items-center gap-2"
        >
          <LogOut className="h-4 w-4" />
          <span>تسجيل الخروج</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
