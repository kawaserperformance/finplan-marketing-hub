
import React from "react";
import MarketTargetInfo from '../MarketTargetInfo';
import CompetitorsInfo from '../CompetitorsInfo';
import MarketSizeShare from '../MarketSizeShare';
import MarketShareChart from '../MarketShareChart';

interface MarketOverviewTabProps {
  formData: any;
  updateFormField: (field: string, value: any) => void;
}

const MarketOverviewTab = ({ formData, updateFormField }: MarketOverviewTabProps) => {
  return (
    <>
      <div className="grid md:grid-cols-2 gap-6">
        <MarketTargetInfo
          targetMarket={formData.target_market}
          onChange={(value) => updateFormField('target_market', value)}
        />

        <CompetitorsInfo
          competitors={formData.competitors}
          onChange={(value) => updateFormField('competitors', value)}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <MarketSizeShare
          marketSize={formData.market_size}
          marketShare={formData.market_share}
          onMarketSizeChange={(value) => updateFormField('market_size', value)}
          onMarketShareChange={(value) => updateFormField('market_share', value)}
        />

        <MarketShareChart 
          marketShare={formData.market_share}
          id="market-share-chart"
        />
      </div>
    </>
  );
};

export default MarketOverviewTab;
