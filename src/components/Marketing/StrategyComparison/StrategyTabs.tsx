
import React from 'react';
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StrategyOption } from './StrategyOption';

interface StrategyTabsProps {
  strategies: StrategyOption[];
}

const StrategyTabs = ({ strategies }: StrategyTabsProps) => {
  return (
    <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-6">
      {strategies.map(strategy => (
        <TabsTrigger key={strategy.id} value={strategy.id}>
          {strategy.name}
        </TabsTrigger>
      ))}
    </TabsList>
  );
};

export default StrategyTabs;
