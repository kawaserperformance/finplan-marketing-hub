
import React from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import ThemeToggle from "@/components/Theme/ThemeToggle";
import SearchBox from "./SearchBox";
import NotificationButton from "./NotificationButton";
import UserMenu from "./UserMenu";
import MobileNav from "./MobileNav";

interface ActionButtonsProps {
  user: any;
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
  mainNavItems: any[];
  secondaryNavItems: any[];
  handleSignOut: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  user,
  isMenuOpen,
  setIsMenuOpen,
  mainNavItems,
  secondaryNavItems,
  handleSignOut
}) => {
  const isMobile = useIsMobile();

  return (
    <div className="flex items-center gap-2">
      {!isMobile && <SearchBox />}

      <NotificationButton count={2} />

      <ThemeToggle />

      {/* معلومات المستخدم */}
      <UserMenu user={user} handleSignOut={handleSignOut} />

      {/* قائمة الهاتف المحمول */}
      <MobileNav
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        mainNavItems={mainNavItems}
        secondaryNavItems={secondaryNavItems}
        handleSignOut={handleSignOut}
      />
    </div>
  );
};

export default ActionButtons;
