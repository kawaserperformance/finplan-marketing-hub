
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StrategyOption, calculateExpectedRevenue, calculateEstimatedROI } from './StrategyOption';

interface StrategyTableProps {
  strategies: StrategyOption[];
  selectedTabId: string;
}

const StrategyTable = ({ strategies, selectedTabId }: StrategyTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>معايير المقارنة</TableHead>
          {strategies.map(strategy => (
            <TableHead 
              key={strategy.id} 
              className={selectedTabId === strategy.id ? 'bg-primary/10' : ''}
            >
              {strategy.name}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">ميزانية التسويق الشهرية</TableCell>
          {strategies.map(strategy => (
            <TableCell 
              key={strategy.id} 
              className={selectedTabId === strategy.id ? 'bg-primary/10 font-medium' : ''}
            >
              {strategy.data.budget.toLocaleString()} ريال
            </TableCell>
          ))}
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">نسبة تكاليف الإعلان</TableCell>
          {strategies.map(strategy => (
            <TableCell 
              key={strategy.id} 
              className={selectedTabId === strategy.id ? 'bg-primary/10 font-medium' : ''}
            >
              {strategy.data.ad_cost_percentage.toFixed(1)}%
            </TableCell>
          ))}
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">الإيرادات المتوقعة</TableCell>
          {strategies.map(strategy => (
            <TableCell 
              key={strategy.id} 
              className={selectedTabId === strategy.id ? 'bg-primary/10 font-medium' : ''}
            >
              {calculateExpectedRevenue(
                strategy.data.budget,
                strategy.data.ad_cost_percentage
              ).toLocaleString()} ريال
            </TableCell>
          ))}
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">العائد على الاستثمار التقديري</TableCell>
          {strategies.map(strategy => {
            const roi = calculateEstimatedROI(
              strategy.data.budget,
              strategy.data.ad_cost_percentage
            );
            return (
              <TableCell 
                key={strategy.id} 
                className={`${selectedTabId === strategy.id ? 'bg-primary/10 font-medium' : ''} 
                           ${roi > 100 ? 'text-green-600' : roi > 50 ? 'text-yellow-600' : 'text-red-600'}`}
              >
                {roi.toFixed(1)}%
              </TableCell>
            );
          })}
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">توزيع مراحل القمع التسويقي</TableCell>
          {strategies.map(strategy => (
            <TableCell 
              key={strategy.id} 
              className={selectedTabId === strategy.id ? 'bg-primary/10 font-medium' : ''}
            >
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2 py-1 bg-primary text-white rounded-sm">TOFU: {strategy.data.tofu_percentage}%</span>
                <span className="px-2 py-1 bg-secondary text-white rounded-sm">MOFU: {strategy.data.mofu_percentage}%</span>
                <span className="px-2 py-1 bg-accent rounded-sm">BOFU: {strategy.data.bofu_percentage}%</span>
              </div>
            </TableCell>
          ))}
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default StrategyTable;
