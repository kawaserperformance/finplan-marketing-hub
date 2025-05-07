
import React from "react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Competitor } from "@/types/tools";

interface CompetitorChartProps {
  competitors: Competitor[];
}

const CompetitorChart = ({ competitors }: CompetitorChartProps) => {
  const prepareChartData = () => {
    return [
      { category: "التسعير", ...competitors.reduce((acc, comp) => ({ ...acc, [comp.name]: comp.pricing }), {}) },
      { category: "الجودة", ...competitors.reduce((acc, comp) => ({ ...acc, [comp.name]: comp.quality }), {}) },
      { category: "التسويق", ...competitors.reduce((acc, comp) => ({ ...acc, [comp.name]: comp.marketing }), {}) },
      { category: "خدمة العملاء", ...competitors.reduce((acc, comp) => ({ ...acc, [comp.name]: comp.service }), {}) },
      { category: "الابتكار", ...competitors.reduce((acc, comp) => ({ ...acc, [comp.name]: comp.innovation }), {}) }
    ];
  };

  return (
    <div className="h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={prepareChartData()}>
          <PolarGrid />
          <PolarAngleAxis dataKey="category" />
          <PolarRadiusAxis domain={[0, 10]} />
          {competitors.map((comp, index) => (
            <Radar
              key={comp.id}
              name={comp.name}
              dataKey={comp.name}
              stroke={index === 0 ? "#29e45c" : ["#3e3f5f", "#ffde59", "#0ea5e9", "#f97316"][index % 4]}
              fill={index === 0 ? "#29e45c" : ["#3e3f5f", "#ffde59", "#0ea5e9", "#f97316"][index % 4]}
              fillOpacity={0.3}
            />
          ))}
          <Tooltip />
          <Legend />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CompetitorChart;
