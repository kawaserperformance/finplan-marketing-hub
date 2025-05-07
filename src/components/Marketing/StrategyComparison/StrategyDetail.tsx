
import React from 'react';
import { Button } from "@/components/ui/button";
import { TabsContent } from "@/components/ui/tabs";
import { DollarSign } from "lucide-react";
import BudgetDerivedInfo from '../BudgetDerivedInfo';
import { FunnelDistributionChart } from '../FunnelDistributionChart';
import { StrategyOption } from './StrategyOption';

interface StrategyDetailProps {
  strategy: StrategyOption;
}

const StrategyDetail = ({
  strategy
}: StrategyDetailProps) => {
  return (
    <TabsContent value={strategy.id} className="pt-4 space-y-6">
      <div className="bg-muted/20 border rounded-lg p-4 mb-8">
        <h3 className="text-lg font-bold mb-2 text-primary">{strategy.name}</h3>
        <p className="text-muted-foreground">{strategy.description}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="bg-card border rounded-lg p-4 mb-6">
            <h3 className="flex items-center gap-2 text-lg font-medium mb-4">
              <DollarSign className="h-5 w-5 text-primary" /> 
              التفاصيل المالية
            </h3>
            <BudgetDerivedInfo 
              budget={strategy.budget} 
              expectedRevenue={strategy.expectedRevenue} 
            />
          </div>
          
          <div className="space-y-4">
            <div className="bg-card border rounded-lg p-4">
              <h3 className="text-md font-semibold mb-2">مزايا هذه الاستراتيجية</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                {strategy.advantages.map((advantage, index) => (
                  <li key={index}>{advantage}</li>
                ))}
              </ul>
            </div>
            
            <div className="bg-card border rounded-lg p-4">
              <h3 className="text-md font-semibold mb-2">عيوب هذه الاستراتيجية</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                {strategy.disadvantages.map((disadvantage, index) => (
                  <li key={index}>{disadvantage}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <FunnelDistributionChart 
            tofuPercentage={strategy.tofuPercentage}
            mofuPercentage={strategy.mofuPercentage}
            bofuPercentage={strategy.bofuPercentage}
            readOnly={true}
          />
          
          <div className="flex justify-end">
            <Button className="bg-primary text-white hover:bg-primary/90">
              اختيار هذه الاستراتيجية
            </Button>
          </div>
        </div>
      </div>
    </TabsContent>
  );
};

export default StrategyDetail;
