
import React from "react";
import { Link } from "react-router-dom";

interface DashboardLogoProps {
  title: string;
}

const DashboardLogo: React.FC<DashboardLogoProps> = ({ title }) => {
  return (
    <div className="flex items-center">
      <Link to="/dashboard" className="flex items-center hover:opacity-80 transition-opacity">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary to-primary/70">
          {title}
        </h1>
      </Link>
    </div>
  );
};

export default DashboardLogo;
