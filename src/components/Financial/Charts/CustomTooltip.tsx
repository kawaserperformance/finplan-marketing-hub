
import React from 'react';
import { translateKey } from './chartUtils';

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
  formatter?: (value: any) => string;
}

const CustomTooltip = ({ active, payload, label, formatter }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-md shadow-md border border-gray-200">
        <p className="font-medium text-gray-700 mb-2">{`${label}`}</p>
        {payload.map((entry, index) => {
          const value = formatter ? formatter(entry.value) : entry.value.toLocaleString();
          return (
            <p 
              key={`item-${index}`} 
              style={{ color: entry.color }}
              className="text-sm"
            >
              {`${translateKey(entry.name)}: ${value}`}
            </p>
          );
        })}
      </div>
    );
  }
  return null;
};

export default CustomTooltip;
