
import React from 'react';
import { NavLink } from "react-router-dom";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Menu } from 'lucide-react';

interface NavItem {
  path: string;
  label: string;
  icon: JSX.Element;
}

interface DesktopNavProps {
  mainNavItems: NavItem[];
  secondaryNavItems: NavItem[];
}

const DesktopNav = ({ mainNavItems, secondaryNavItems }: DesktopNavProps) => {
  return (
    <nav className="hidden md:flex items-center space-x-1 rtl:space-x-reverse">
      <div className="flex border rounded-lg p-1 gap-1 bg-muted/50">
        {mainNavItems.slice(0, 5).map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-md text-sm flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                isActive
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`
            }
            title={item.label}
          >
            {item.icon}
            <span className="hidden lg:inline">{item.label}</span>
          </NavLink>
        ))}
        
        {/* قائمة منسدلة للعناصر المتبقية */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="px-2">
              <Menu className="h-4 w-4" />
              <span className="sr-only">المزيد من الخيارات</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-card border shadow-md">
            <DropdownMenuLabel>صفحات إضافية</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {mainNavItems.slice(5).map((item) => (
              <DropdownMenuItem key={item.path} asChild>
                <NavLink to={item.path} className="w-full flex items-center gap-2">
                  {item.icon}
                  <span>{item.label}</span>
                </NavLink>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            {secondaryNavItems.map((item) => (
              <DropdownMenuItem key={item.path} asChild>
                <NavLink to={item.path} className="w-full flex items-center gap-2">
                  {item.icon}
                  <span>{item.label}</span>
                </NavLink>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
};

export default DesktopNav;
