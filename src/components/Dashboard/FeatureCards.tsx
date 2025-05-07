
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { ChartPie, BarChart2, TrendingUp, Users, LineChart, FileBarChart, Target, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FeatureCards = () => {
  const features = [
    {
      title: 'تحليل السوق',
      description: 'اكتشف خصائص السوق المستهدف وفهم المنافسين',
      icon: <Users className="h-6 w-6 text-blue-500" />,
      path: '/dashboard/market',
      bgClass: 'bg-blue-500/10',
      color: 'text-blue-500',
      buttonVariant: 'ghost' as const
    },
    {
      title: 'التحليل المالي',
      description: 'تحليل التكاليف والإيرادات ونقطة التعادل',
      icon: <TrendingUp className="h-6 w-6 text-green-500" />,
      path: '/dashboard/financial',
      bgClass: 'bg-green-500/10',
      color: 'text-green-500',
      buttonVariant: 'ghost' as const
    },
    {
      title: 'استراتيجية التسويق',
      description: 'خطط استراتيجيتك التسويقية وتحليل العائد على الاستثمار',
      icon: <ChartPie className="h-6 w-6 text-amber-500" />,
      path: '/dashboard/marketing',
      bgClass: 'bg-amber-500/10',
      color: 'text-amber-500',
      buttonVariant: 'ghost' as const
    },
    {
      title: 'تحليل نقطة التعادل',
      description: 'حساب نقطة التعادل وتحليل هامش الأمان',
      icon: <LineChart className="h-6 w-6 text-primary" />,
      path: '/dashboard/breakeven',
      bgClass: 'bg-primary/10',
      color: 'text-primary',
      buttonVariant: 'ghost' as const
    },
    {
      title: 'التقارير الدورية',
      description: 'الوصول إلى تقارير شاملة وتحليلات متقدمة',
      icon: <FileBarChart className="h-6 w-6 text-purple-500" />,
      path: '/dashboard/reports',
      bgClass: 'bg-purple-500/10',
      color: 'text-purple-500',
      buttonVariant: 'ghost' as const
    },
    {
      title: 'تحليل المنافسين',
      description: 'تحليل نقاط القوة والضعف للمنافسين في السوق',
      icon: <Target className="h-6 w-6 text-rose-500" />,
      path: '/dashboard/tools',
      bgClass: 'bg-rose-500/10',
      color: 'text-rose-500',
      buttonVariant: 'ghost' as const
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {features.map((feature, index) => (
        <Card 
          key={index} 
          className="h-full cursor-pointer hover:-translate-y-1 hover:shadow-md transition-all duration-300 overflow-hidden group"
        >
          <CardContent className="p-6 flex flex-col h-full">
            <div className={`w-12 h-12 rounded-full ${feature.bgClass} flex items-center justify-center mb-4`}>
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-sm text-muted-foreground flex-grow">{feature.description}</p>
            <Button 
              variant={feature.buttonVariant} 
              className={`justify-start px-0 mt-4 ${feature.color}`}
              asChild
            >
              <Link to={feature.path} className="flex items-center gap-1">
                استكشاف
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default FeatureCards;
