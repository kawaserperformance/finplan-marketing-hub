
import { NavLink } from "react-router-dom";

interface NavItemProps {
  path: string;
  label: string;
  icon: JSX.Element;
  onClick?: () => void;
}

const NavItem = ({ path, label, icon, onClick }: NavItemProps) => (
  <NavLink
    to={path}
    className={({ isActive }) =>
      `flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
        isActive
          ? "bg-primary/10 text-primary font-medium"
          : "text-foreground/70 hover:bg-muted hover:text-foreground"
      }`
    }
    onClick={onClick}
    aria-label={label}
    title={label}
  >
    <div className="flex items-center justify-center w-5 h-5" aria-hidden="true">
      {icon}
    </div>
    <span className="text-sm md:text-base">{label}</span>
  </NavLink>
);

export default NavItem;
