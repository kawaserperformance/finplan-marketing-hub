
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import DashboardLogo from "./TopNav/DashboardLogo";
import DesktopNav from "./TopNav/DesktopNav";
import ActionButtons from "./TopNav/ActionButtons";
import { getMainNavItems, getSecondaryNavItems } from "./TopNav/NavItems";

const DashboardTopNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { signOut, user } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  // Get navigation items
  const mainNavItems = getMainNavItems();
  const secondaryNavItems = getSecondaryNavItems();

  return (
    <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-lg shadow-sm border-b border-border">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* الشعار والعنوان */}
          <DashboardLogo title="نظام تحليل الأعمال" />

          {/* شريط التنقل للشاشات المتوسطة والكبيرة */}
          <DesktopNav 
            mainNavItems={mainNavItems} 
            secondaryNavItems={secondaryNavItems} 
          />

          {/* الإجراءات على اليمين */}
          <ActionButtons 
            user={user}
            isMenuOpen={isMenuOpen}
            setIsMenuOpen={setIsMenuOpen}
            mainNavItems={mainNavItems}
            secondaryNavItems={secondaryNavItems}
            handleSignOut={handleSignOut}
          />
        </div>
      </div>
    </header>
  );
};

export default DashboardTopNav;
