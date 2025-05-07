
import { SetStateAction, Dispatch } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  path: string;
  icon: JSX.Element;
}

interface MobileNavProps {
  isMenuOpen: boolean;
  setIsMenuOpen: Dispatch<SetStateAction<boolean>>;
  mainNavItems: NavItem[];
  secondaryNavItems: NavItem[];
  handleSignOut: () => void;
}

const MobileNav = ({
  isMenuOpen,
  setIsMenuOpen,
  mainNavItems,
  secondaryNavItems,
  handleSignOut,
}: MobileNavProps) => {
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="block md:hidden rounded-full hover:bg-muted transition-all duration-300"
          aria-label="فتح القائمة"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-full max-w-xs p-0">
        <SheetHeader className="border-b border-border p-4 text-right">
          <SheetTitle className="text-gradient">نظام تحليل الأعمال</SheetTitle>
        </SheetHeader>

        <div className="py-4 px-2">
          <div className="space-y-1 mb-4">
            {mainNavItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className="flex items-center gap-2 p-3 hover:bg-muted transition-all duration-200 rounded-md"
              >
                <span className="text-primary">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <Separator className="my-4" />

          <div className="space-y-1">
            {secondaryNavItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className="flex items-center gap-2 p-3 hover:bg-muted transition-all duration-200 rounded-md"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}

            <Button
              variant="ghost"
              onClick={() => {
                handleSignOut();
                closeMenu();
              }}
              className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-2 h-4 w-4"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
