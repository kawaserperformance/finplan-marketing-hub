
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TabsContent } from "@/components/ui/tabs";
import { StrategyOption, calculateExpectedRevenue, calculateEstimatedROI } from './StrategyOption';

interface StrategyTableProps {
  strategies: StrategyOption[];
  selectedTabId: string;
}

const StrategyTable = ({ strategies, selectedTabId }: StrategyTableProps) => {
  const formatCurrency = (value: number) => {
    return value.toLocaleString('ar-SA', { 
      style: 'currency', 
      currency: 'SAR',
      maximumFractionDigits: 0 
    });
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  return (
    <TabsContent value="comparison" className="pt-4">
      <div className="rounded-md border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-bold">الإستراتيجية</TableHead>
              <TableHead className="text-right">الميزانية</TableHead>
              <TableHead className="text-right">نسبة تكلفة الإعلان</TableHead>
              <TableHead className="text-right">الإيرادات المتوقعة</TableHead>
              <TableHead className="text-right">العائد على الاستثمار</TableHead>
              <TableHead className="text-right">توزيع القمع</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {strategies.map(strategy => (
              <TableRow 
                key={strategy.id} 
                className={selectedTabId === strategy.id ? "bg-primary/10" : ""}
              >
                <TableCell className="font-medium">
                  {strategy.name}
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(strategy.budget)}
                </TableCell>
                <TableCell className="text-right">
                  {formatPercentage(strategy.adCostPercentage)}
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(strategy.expectedRevenue)}
                </TableCell>
                <TableCell className="text-right">
                  {formatPercentage(strategy.estimatedROI)}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <div 
                      className="h-2 bg-primary" 
                      style={{width: `${strategy.tofuPercentage}%`}}
                      title={`أعلى القمع: ${strategy.tofuPercentage}%`}
                    />
                    <div 
                      className="h-2 bg-secondary" 
                      style={{width: `${strategy.mofuPercentage}%`}}
                      title={`وسط القمع: ${strategy.mofuPercentage}%`}
                    />
                    <div 
                      className="h-2 bg-yellow-400" 
                      style={{width: `${strategy.bofuPercentage}%`}}
                      title={`أسفل القمع: ${strategy.bofuPercentage}%`}
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </TabsContent>
  );
};

export default StrategyTable;
