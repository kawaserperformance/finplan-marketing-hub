
import React from 'react';
import { ResponsiveContainer } from 'recharts';

interface ChartContainerProps {
  children: React.ReactElement;
  height?: number | string;
  width?: number | string;
  className?: string;
}

const ChartContainer: React.FC<ChartContainerProps> = ({
  children,
  height = 300,
  width = "100%",
  className = ""
}) => {
  return (
    <div className={`${className} chart-container`}>
      <ResponsiveContainer width={width} height={height}>
        {children}
      </ResponsiveContainer>
    </div>
  );
};

export default ChartContainer;
