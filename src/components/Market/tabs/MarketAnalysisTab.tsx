
import React from "react";
import CompetitorsMatrix from '../CompetitorsMatrix';
import MarketSegmentation from '../MarketSegmentation';
import MarketAnalysisTips from '../MarketAnalysisTips';
import MarketExportOptions from '../MarketExportOptions';

interface MarketAnalysisTabProps {
  businessName?: string;
}

const MarketAnalysisTab = ({ businessName = "نشاطي التجاري" }: MarketAnalysisTabProps) => {
  return (
    <>
      <div className="grid md:grid-cols-2 gap-6">
        <CompetitorsMatrix competitors={[]} />
        <MarketSegmentation />
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <MarketAnalysisTips />
        <MarketExportOptions businessName={businessName} />
      </div>
    </>
  );
};

export default MarketAnalysisTab;
