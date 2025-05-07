
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { ChartPie, BarChart2, TrendingUp, Users } from 'lucide-react';

const FeatureCards = () => {
  const features = [
    {
      title: 'تحليل السوق',
      description: 'اكتشف خصائص السوق المستهدف وفهم المنافسين',
      icon: <Users className="h-6 w-6 text-blue-500" />,
      path: '/dashboard/market',
      bgClass: 'bg-blue-500/10'
    },
    {
      title: 'التحليل المالي',
      description: 'تحليل التكاليف والإيرادات ونقطة التعادل',
      icon: <TrendingUp className="h-6 w-6 text-green-500" />,
      path: '/dashboard/financial',
      bgClass: 'bg-green-500/10'
    },
    {
      title: 'استراتيجية التسويق',
      description: 'خطط استراتيجيتك التسويقية وتحليل العائد على الاستثمار',
      icon: <ChartPie className="h-6 w-6 text-amber-500" />,
      path: '/dashboard/marketing',
      bgClass: 'bg-amber-500/10'
    },
    {
      title: 'التقارير والتحليلات',
      description: 'الوصول إلى تقارير شاملة وتحليلات متقدمة',
      icon: <BarChart2 className="h-6 w-6 text-purple-500" />,
      path: '/dashboard/reports',
      bgClass: 'bg-purple-500/10'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {features.map((feature, index) => (
        <Link key={index} to={feature.path}>
          <Card className="h-full cursor-pointer hover:-translate-y-1 hover:shadow-md transition-all duration-300">
            <CardContent className="p-6 flex flex-col h-full">
              <div className={`w-12 h-12 rounded-full ${feature.bgClass} flex items-center justify-center mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground flex-grow">{feature.description}</p>
              <div className="text-sm font-medium text-primary mt-4">
                استكشاف &rarr;
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export default FeatureCards;
