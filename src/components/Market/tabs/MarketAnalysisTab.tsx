
import React from "react";
import CompetitorsMatrix, { Competitor } from '../CompetitorsMatrix';
import MarketSegmentation from '../MarketSegmentation';
import MarketAnalysisTips from '../MarketAnalysisTips';
import MarketExportOptions from '../MarketExportOptions';
import { MarketSegment } from "@/hooks/useMarketSegments";

interface MarketAnalysisTabProps {
  competitors: Competitor[];
  segments: MarketSegment[];
  onSaveCompetitor?: (competitor: Competitor) => void;
  onDeleteCompetitor?: (id: string) => void;
  isYourBusiness?: (competitor: Competitor) => boolean;
  onSaveSegment?: (segment: MarketSegment) => Promise<boolean>;
  onDeleteSegment?: (id: string) => Promise<boolean>;
  segmentsLoading?: boolean;
  businessName?: string;
}

const MarketAnalysisTab = ({ 
  competitors,
  onSaveCompetitor,
  onDeleteCompetitor,
  isYourBusiness,
  segments,
  onSaveSegment,
  onDeleteSegment,
  segmentsLoading,
  businessName = "نشاطك التجاري" 
}: MarketAnalysisTabProps) => {
  return (
    <>
      <div className="grid md:grid-cols-2 gap-6">
        <CompetitorsMatrix 
          competitors={competitors}
          onSaveCompetitor={onSaveCompetitor}
          onDeleteCompetitor={onDeleteCompetitor}
          isYourBusiness={isYourBusiness}
          businessName={businessName}
        />
        <MarketSegmentation 
          segments={segments}
          onSaveSegment={onSaveSegment}
          onDeleteSegment={onDeleteSegment}
          loading={segmentsLoading}
        />
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <MarketAnalysisTips businessName={businessName} />
        <MarketExportOptions businessName={businessName} />
      </div>
    </>
  );
};

export default MarketAnalysisTab;
