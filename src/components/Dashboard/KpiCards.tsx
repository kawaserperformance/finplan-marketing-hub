
import React from 'react';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { PercentIcon, TrendingUp, PieChart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface KpiCardProps {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  footer: string;
  color: string;
  link: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ 
  title, value, description, icon, footer, color, link 
}) => (
  <Card className="overflow-hidden hover:shadow-md transition-all duration-300">
    <CardHeader className={`pb-2 ${color}`}>
      <div className="flex justify-between items-center">
        <CardTitle className="text-lg font-bold">{title}</CardTitle>
        <div className="p-2 bg-white rounded-full shadow-sm">
          {icon}
        </div>
      </div>
    </CardHeader>
    <CardContent className="pt-4">
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-sm text-muted-foreground mt-1 mb-4">{description}</p>
      <div className="text-xs text-muted-foreground">{footer}</div>
      <Button variant="link" className="px-0 mt-2 text-primary" asChild>
        <Link to={link}>عرض التفاصيل &larr;</Link>
      </Button>
    </CardContent>
  </Card>
);

interface KpiCardsProps {
  cards: KpiCardProps[];
}

const KpiCards: React.FC<KpiCardsProps> = ({ cards }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {cards.map((card, index) => (
        <KpiCard key={index} {...card} />
      ))}
    </div>
  );
};

export default KpiCards;
