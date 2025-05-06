
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";
import { MarketingFormData } from '@/types/marketing';
import { StrategyOption, createComparisonStrategies } from './StrategyComparison/StrategyOption';
import StrategyHeader from './StrategyComparison/StrategyHeader';
import StrategyTabs from './StrategyComparison/StrategyTabs';
import StrategyTable from './StrategyComparison/StrategyTable';
import StrategyDetail from './StrategyComparison/StrategyDetail';

interface MarketingStrategyComparisonProps {
  currentStrategy: MarketingFormData;
}

const MarketingStrategyComparison = ({ currentStrategy }: MarketingStrategyComparisonProps) => {
  // إنشاء استراتيجيات للمقارنة
  const [strategies] = useState<StrategyOption[]>(() => 
    createComparisonStrategies(currentStrategy)
  );
  
  const [selectedTabId, setSelectedTabId] = useState<string>('default');

  return (
    <Card className="mb-6">
      <StrategyHeader />
      
      <CardContent>
        <Tabs defaultValue="default" onValueChange={setSelectedTabId}>
          <StrategyTabs strategies={strategies} />
          
          <StrategyTable 
            strategies={strategies} 
            selectedTabId={selectedTabId} 
          />
          
          {strategies.map(strategy => (
            <StrategyDetail key={strategy.id} strategy={strategy} />
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default MarketingStrategyComparison;
