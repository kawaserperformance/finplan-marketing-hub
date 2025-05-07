
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { TimeFrame } from './types';

interface TimeFrameSelectorProps {
  timeFrame: TimeFrame;
  onTimeFrameChange: (timeFrame: TimeFrame) => void;
}

const TimeFrameSelector = ({ timeFrame, onTimeFrameChange }: TimeFrameSelectorProps) => {
  return (
    <div className="inline-flex items-center gap-1 p-1 border rounded-md">
      <Button
        variant={timeFrame === "yearly" ? "default" : "ghost"}
        size="sm"
        onClick={() => onTimeFrameChange("yearly")}
        className="text-xs"
      >
        سنوي
      </Button>
      <Button
        variant={timeFrame === "quarterly" ? "default" : "ghost"}
        size="sm"
        onClick={() => onTimeFrameChange("quarterly")}
        className="text-xs"
      >
        ربع سنوي
      </Button>
      <Button
        variant={timeFrame === "monthly" ? "default" : "ghost"}
        size="sm"
        onClick={() => onTimeFrameChange("monthly")}
        className="text-xs"
      >
        شهري
      </Button>
    </div>
  );
};

export default TimeFrameSelector;
