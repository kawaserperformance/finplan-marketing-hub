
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

const StrategyDetail = ({ strategy }: StrategyDetailProps) => {
  return (
    <TabsContent key={strategy.id} value={strategy.id} className="pt-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold mb-3 flex items-center">
            <DollarSign className="h-4 w-4 ml-1 text-primary" />
            تفاصيل ميزانية {strategy.name}
          </h3>
          <BudgetDerivedInfo 
            budget={strategy.data.budget} 
            adCostPercentage={strategy.data.ad_cost_percentage} 
          />
        </div>
        <div>
          <h3 className="font-semibold mb-3">توزيع مراحل القمع التسويقي</h3>
          <div className="h-64">
            <FunnelDistributionChart 
              tofuPercentage={strategy.data.tofu_percentage} 
              mofuPercentage={strategy.data.mofu_percentage} 
              bofuPercentage={strategy.data.bofu_percentage} 
              onFunnelPercentageChange={() => {}}
              readOnly={true}
            />
          </div>
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t flex justify-end">
        <Button variant="outline">تطبيق هذه الاستراتيجية</Button>
      </div>
    </TabsContent>
  );
};

export default StrategyDetail;
