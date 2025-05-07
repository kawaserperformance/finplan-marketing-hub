
import React from "react";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, Settings, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UserMenuProps {
  user: any;
  handleSignOut: () => void;
}

const UserMenu: React.FC<UserMenuProps> = ({ user, handleSignOut }) => {
  const userFullName = user?.user_metadata?.full_name || "";
  const userEmail = user?.email || "";
  const userAvatar = user?.user_metadata?.avatar_url;
  
  const getInitials = () => {
    if (userFullName) {
      const names = userFullName.split(' ');
      if (names.length >= 2) {
        return `${names[0][0]}${names[1][0]}`.toUpperCase();
      }
      return userFullName[0].toUpperCase();
    }
    return userEmail ? userEmail[0].toUpperCase() : '';
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="hover:bg-muted transition-all duration-200 rounded-full h-9 w-9 p-0"
          aria-label="قائمة المستخدم"
        >
          <Avatar className="h-9 w-9 border-2 border-primary/25 hover:border-primary transition-colors duration-300 ring-offset-background">
            <AvatarImage 
              src={userAvatar} 
              alt={userEmail || "صورة المستخدم"} 
              className="object-cover"
            />
            <AvatarFallback className="bg-primary/10 text-primary font-medium">
              {user ? getInitials() : <UserCircle className="h-5 w-5" />}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        align="end" 
        sideOffset={8} 
        className="w-60 overflow-hidden p-0 animate-fade-in shadow-lg"
      >
        <div className="p-3 bg-primary/10 border-b border-border flex items-center gap-3">
          <Avatar className="h-10 w-10 border border-border">
            <AvatarImage 
              src={userAvatar} 
              alt={userEmail || "صورة المستخدم"} 
              className="object-cover"
            />
            <AvatarFallback className="bg-primary/10 text-primary font-medium">
              {user ? getInitials() : <UserCircle className="h-5 w-5" />}
            </AvatarFallback>
          </Avatar>
          
          <div className="overflow-hidden">
            {userFullName && (
              <p className="font-medium text-sm leading-tight truncate">{userFullName}</p>
            )}
            <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
          </div>
        </div>
        
        <div className="py-2">
          <DropdownMenuItem asChild className="cursor-pointer gap-2 hover:bg-muted">
            <Link to="/dashboard/settings" className="w-full flex items-center">
              <Settings className="ml-2 h-4 w-4 text-muted-foreground" />
              <span>إعدادات الحساب</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem 
            onClick={handleSignOut} 
            className="text-destructive focus:text-destructive cursor-pointer gap-2 hover:bg-destructive/10"
          >
            <LogOut className="ml-2 h-4 w-4" />
            <span>تسجيل الخروج</span>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
