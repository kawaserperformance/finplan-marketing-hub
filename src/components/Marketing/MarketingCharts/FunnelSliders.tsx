
import React from 'react';
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface FunnelSlidersProps {
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
  onFunnelPercentageChange: (stage: string, value: number) => void;
  hasError?: boolean;
}

const FunnelSliders = ({
  tofuPercentage,
  mofuPercentage,
  bofuPercentage,
  onFunnelPercentageChange,
  hasError = false
}: FunnelSlidersProps) => {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between">
          <Label htmlFor="tofu_percentage">أعلى القمع (TOFU)</Label>
          <span>{tofuPercentage}%</span>
        </div>
        <Input
          id="tofu_percentage"
          type="range"
          min="0"
          max="100"
          value={tofuPercentage}
          className={`h-2 ${hasError ? 'border-red-500' : ''}`}
          onChange={(e) => onFunnelPercentageChange('tofu', parseInt(e.target.value))}
        />
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between">
          <Label htmlFor="mofu_percentage">منتصف القمع (MOFU)</Label>
          <span>{mofuPercentage}%</span>
        </div>
        <Input
          id="mofu_percentage"
          type="range"
          min="0"
          max="100"
          value={mofuPercentage}
          className={`h-2 ${hasError ? 'border-red-500' : ''}`}
          onChange={(e) => onFunnelPercentageChange('mofu', parseInt(e.target.value))}
        />
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between">
          <Label htmlFor="bofu_percentage">أسفل القمع (BOFU)</Label>
          <span>{bofuPercentage}%</span>
        </div>
        <Input
          id="bofu_percentage"
          type="range"
          min="0"
          max="100"
          value={bofuPercentage}
          className={`h-2 ${hasError ? 'border-red-500' : ''}`}
          onChange={(e) => onFunnelPercentageChange('bofu', parseInt(e.target.value))}
        />
      </div>
    </div>
  );
};

export default FunnelSliders;
