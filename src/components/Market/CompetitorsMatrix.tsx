
import React from 'react';
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface Competitor {
  id: string;
  name: string;
  strengths: string;
  weaknesses: string;
  priceRating: number;
  qualityRating: number;
  marketSharePercentage: number;
}

interface CompetitorsMatrixProps {
  competitors: Competitor[];
  onEditCompetitor?: (competitor: Competitor) => void;
  onAddCompetitor?: () => void;
}

const CompetitorsMatrix = ({ 
  competitors = [], 
  onEditCompetitor,
  onAddCompetitor
}: CompetitorsMatrixProps) => {
  // If there are no competitors, provide sample data
  const sampleCompetitors: Competitor[] = competitors.length > 0 ? competitors : [
    { id: '1', name: 'المنافس الأول', strengths: 'سعر منخفض، انتشار واسع', weaknesses: 'جودة منخفضة، خدمة عملاء ضعيفة', priceRating: 4, qualityRating: 2, marketSharePercentage: 35 },
    { id: '2', name: 'المنافس الثاني', strengths: 'جودة عالية، سمعة جيدة', weaknesses: 'سعر مرتفع، توفر محدود', priceRating: 2, qualityRating: 5, marketSharePercentage: 20 },
    { id: '3', name: 'نشاطك التجاري', strengths: 'جودة متميزة، خدمة عملاء ممتازة', weaknesses: 'وعي محدود بالعلامة التجارية', priceRating: 3, qualityRating: 4, marketSharePercentage: 25 }
  ];

  const renderRatingStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={`text-lg ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <Activity className="h-5 w-5 text-primary" />
            <CardTitle>تحليل المنافسين</CardTitle>
          </div>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={onAddCompetitor}
                >
                  إضافة منافس
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>أضف منافس جديد للتحليل</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <CardDescription>
          مقارنة نشاطك التجاري بالمنافسين في السوق
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>المنافس</TableHead>
              <TableHead>نقاط القوة</TableHead>
              <TableHead>نقاط الضعف</TableHead>
              <TableHead>السعر</TableHead>
              <TableHead>الجودة</TableHead>
              <TableHead>الحصة السوقية</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sampleCompetitors.map((competitor) => (
              <TableRow 
                key={competitor.id}
                className={competitor.name === 'نشاطك التجاري' ? 'bg-primary/10' : ''}
                onClick={() => onEditCompetitor && onEditCompetitor(competitor)}
                style={{ cursor: onEditCompetitor ? 'pointer' : 'default' }}
              >
                <TableCell className="font-medium">{competitor.name}</TableCell>
                <TableCell>{competitor.strengths}</TableCell>
                <TableCell>{competitor.weaknesses}</TableCell>
                <TableCell>{renderRatingStars(competitor.priceRating)}</TableCell>
                <TableCell>{renderRatingStars(competitor.qualityRating)}</TableCell>
                <TableCell>{competitor.marketSharePercentage}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default CompetitorsMatrix;
