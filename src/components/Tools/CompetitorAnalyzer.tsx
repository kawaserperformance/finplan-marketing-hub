
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Plus, Trash2 } from "lucide-react";

interface Competitor {
  id: number;
  name: string;
  pricing: number;
  quality: number;
  marketing: number;
  service: number;
  innovation: number;
}

const CompetitorAnalyzer = () => {
  const [competitors, setCompetitors] = useState<Competitor[]>([
    { 
      id: 1, 
      name: "نشاطي التجاري", 
      pricing: 8, 
      quality: 8, 
      marketing: 7, 
      service: 9, 
      innovation: 7 
    },
    { 
      id: 2, 
      name: "المنافس أ", 
      pricing: 7, 
      quality: 9, 
      marketing: 9, 
      service: 6, 
      innovation: 8 
    },
    { 
      id: 3, 
      name: "المنافس ب", 
      pricing: 9, 
      quality: 6, 
      marketing: 8, 
      service: 7, 
      innovation: 6 
    }
  ]);

  const [newCompetitor, setNewCompetitor] = useState<string>("");

  const handleCompetitorChange = (id: number, field: keyof Competitor, value: number | string) => {
    setCompetitors((prev) =>
      prev.map((comp) =>
        comp.id === id ? { ...comp, [field]: field === 'name' ? value : Number(value) } : comp
      )
    );
  };

  const addCompetitor = () => {
    if (!newCompetitor.trim()) return;
    
    const newId = Math.max(0, ...competitors.map((c) => c.id)) + 1;
    setCompetitors([
      ...competitors,
      {
        id: newId,
        name: newCompetitor,
        pricing: 5,
        quality: 5,
        marketing: 5,
        service: 5,
        innovation: 5
      }
    ]);
    setNewCompetitor("");
  };

  const removeCompetitor = (id: number) => {
    // لا يمكن حذف نشاطي التجاري (id: 1)
    if (id === 1) return;
    setCompetitors((prev) => prev.filter((comp) => comp.id !== id));
  };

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
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="font-medium mb-2">المنافسين</h3>
          
          <div className="space-y-4">
            {competitors.map((competitor) => (
              <div key={competitor.id} className="space-y-2 p-3 border rounded-md bg-muted/20">
                <div className="flex justify-between items-center">
                  <Label htmlFor={`name-${competitor.id}`}>اسم المنافس</Label>
                  {competitor.id !== 1 && (
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="h-8 w-8 text-destructive hover:bg-destructive/10"
                      onClick={() => removeCompetitor(competitor.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <Input
                  id={`name-${competitor.id}`}
                  value={competitor.name}
                  onChange={(e) => handleCompetitorChange(competitor.id, "name", e.target.value)}
                  disabled={competitor.id === 1} // لا يمكن تغيير اسم نشاطي التجاري
                />
                
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <div>
                    <Label htmlFor={`pricing-${competitor.id}`}>التسعير (1-10)</Label>
                    <Input
                      id={`pricing-${competitor.id}`}
                      type="number"
                      min="1"
                      max="10"
                      value={competitor.pricing}
                      onChange={(e) => handleCompetitorChange(competitor.id, "pricing", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`quality-${competitor.id}`}>الجودة (1-10)</Label>
                    <Input
                      id={`quality-${competitor.id}`}
                      type="number"
                      min="1"
                      max="10"
                      value={competitor.quality}
                      onChange={(e) => handleCompetitorChange(competitor.id, "quality", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`marketing-${competitor.id}`}>التسويق (1-10)</Label>
                    <Input
                      id={`marketing-${competitor.id}`}
                      type="number"
                      min="1"
                      max="10"
                      value={competitor.marketing}
                      onChange={(e) => handleCompetitorChange(competitor.id, "marketing", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`service-${competitor.id}`}>خدمة العملاء (1-10)</Label>
                    <Input
                      id={`service-${competitor.id}`}
                      type="number"
                      min="1"
                      max="10"
                      value={competitor.service}
                      onChange={(e) => handleCompetitorChange(competitor.id, "service", e.target.value)}
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor={`innovation-${competitor.id}`}>الابتكار (1-10)</Label>
                    <Input
                      id={`innovation-${competitor.id}`}
                      type="number"
                      min="1"
                      max="10"
                      value={competitor.innovation}
                      onChange={(e) => handleCompetitorChange(competitor.id, "innovation", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
            
            <div className="flex items-center space-x-2 space-x-reverse">
              <Input
                placeholder="اسم المنافس الجديد"
                value={newCompetitor}
                onChange={(e) => setNewCompetitor(e.target.value)}
              />
              <Button onClick={addCompetitor} className="flex-shrink-0">
                <Plus className="h-4 w-4 me-2" /> إضافة
              </Button>
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="font-medium mb-2">تحليل المنافسين</h3>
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
        </div>
      </div>
    </div>
  );
};

export default CompetitorAnalyzer;
