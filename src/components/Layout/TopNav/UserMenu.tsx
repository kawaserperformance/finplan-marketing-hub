
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, LogOut, Settings, UserCircle, CreditCard, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface UserMenuProps {
  user: any;
  handleSignOut: () => void;
}

const UserMenu: React.FC<UserMenuProps> = ({ user, handleSignOut }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="hover:bg-muted transition-all duration-200 rounded-full h-9 w-9 p-0"
          aria-label="قائمة المستخدم"
        >
          <Avatar className="h-9 w-9 border-2 border-primary/25 hover:border-primary transition-colors duration-300">
            <AvatarImage src={user?.user_metadata?.avatar_url} alt={user?.email || "صورة المستخدم"} />
            <AvatarFallback className="bg-primary/10 text-primary">
              {user?.email ? user.email.charAt(0).toUpperCase() : <UserCircle />}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-56 overflow-hidden p-0 animate-fade-in">
        <div className="p-3 bg-primary/10 border-b border-border flex items-center gap-2">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user?.user_metadata?.avatar_url} alt={user?.email || "صورة المستخدم"} />
            <AvatarFallback className="bg-primary/10 text-primary">
              {user?.email ? user.email.charAt(0).toUpperCase() : <User />}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{user?.user_metadata?.full_name || user?.email}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
        
        <div className="py-2">
          <DropdownMenuItem asChild className="cursor-pointer gap-2">
            <Link to="/dashboard/settings">
              <Settings className="ml-2 h-4 w-4" />
              <span>إعدادات الحساب</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive cursor-pointer gap-2">
            <LogOut className="ml-2 h-4 w-4" />
            <span>تسجيل الخروج</span>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
