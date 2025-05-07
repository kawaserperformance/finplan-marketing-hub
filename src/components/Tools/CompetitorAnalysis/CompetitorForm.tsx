
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { Competitor } from "@/types/tools";

interface CompetitorFormProps {
  competitors: Competitor[];
  newCompetitor: string;
  setNewCompetitor: (value: string) => void;
  handleCompetitorChange: (id: number, field: keyof Competitor, value: number | string) => void;
  addCompetitor: () => void;
  removeCompetitor: (id: number) => void;
}

const CompetitorForm = ({
  competitors,
  newCompetitor,
  setNewCompetitor,
  handleCompetitorChange,
  addCompetitor,
  removeCompetitor
}: CompetitorFormProps) => {
  return (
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
  );
};

export default CompetitorForm;
