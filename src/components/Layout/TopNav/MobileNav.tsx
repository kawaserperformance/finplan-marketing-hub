
import React from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, LogOut } from 'lucide-react';
import NavItem from './NavItem';

interface NavItemType {
  path: string;
  label: string;
  icon: JSX.Element;
}

interface MobileNavProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
  mainNavItems: NavItemType[];
  secondaryNavItems: NavItemType[];
  handleSignOut: () => void;
}

const MobileNav = ({ 
  isMenuOpen, 
  setIsMenuOpen, 
  mainNavItems, 
  secondaryNavItems, 
  handleSignOut 
}: MobileNavProps) => {
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="md:hidden">
      <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="ml-2" aria-label="القائمة">
            <Menu className="h-5 w-5" />
            <span className="sr-only">القائمة</span>
          </Button>
        </SheetTrigger>
        <SheetContent 
          side="right" 
          className="p-0 w-[80%] sm:w-[350px] bg-background"
          onEscapeKeyDown={() => setIsMenuOpen(false)}
          onInteractOutside={() => setIsMenuOpen(false)}
        >
          <SheetHeader className="border-b p-4">
            <SheetTitle className="text-right">القائمة</SheetTitle>
          </SheetHeader>
          <nav className="py-4 flex flex-col gap-1 px-2 max-h-[calc(100vh-5rem)] overflow-y-auto">
            {mainNavItems.map((item) => (
              <NavItem 
                key={item.path} 
                path={item.path} 
                label={item.label} 
                icon={item.icon} 
                onClick={toggleMenu}
              />
            ))}
            <div className="h-px bg-border my-2" aria-hidden="true" />
            {secondaryNavItems.map((item) => (
              <NavItem 
                key={item.path} 
                path={item.path} 
                label={item.label} 
                icon={item.icon} 
                onClick={toggleMenu}
              />
            ))}
            <Button
              variant="ghost"
              className="w-full flex items-center justify-start gap-3 px-3 py-2 mt-2 text-destructive hover:bg-destructive/10"
              onClick={handleSignOut}
              aria-label="تسجيل الخروج"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
              <span>تسجيل الخروج</span>
            </Button>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileNav;
