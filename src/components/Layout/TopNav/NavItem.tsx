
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
          ? "bg-primary/10 text-primary"
          : "text-foreground/70 hover:bg-muted hover:text-foreground"
      }`
    }
    onClick={onClick}
  >
    {icon}
    <span>{label}</span>
  </NavLink>
);

export default NavItem;
