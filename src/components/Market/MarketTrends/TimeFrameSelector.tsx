
import React from 'react';
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TimeFrame } from './types';

interface TimeFrameSelectorProps {
  timeFrame: TimeFrame;
  onTimeFrameChange: (value: TimeFrame) => void;
}

const TimeFrameSelector = ({ timeFrame, onTimeFrameChange }: TimeFrameSelectorProps) => {
  return (
    <div className="flex items-center gap-2">
      <Label htmlFor="timeframe-selector" className="text-sm">الإطار الزمني:</Label>
      <Select value={timeFrame} onValueChange={(value) => onTimeFrameChange(value as TimeFrame)}>
        <SelectTrigger className="h-8 w-40">
          <SelectValue placeholder="اختر الإطار الزمني" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="yearly">سنوي</SelectItem>
          <SelectItem value="quarterly">ربع سنوي</SelectItem>
          <SelectItem value="monthly">شهري</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default TimeFrameSelector;
