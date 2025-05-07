
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Calculator, LineChart } from 'lucide-react';
import CompetitorAnalyzer from '@/components/Tools/CompetitorAnalyzer';
import MarketingBudgetPlanner from '@/components/Tools/MarketingBudgetPlanner';
import BreakevenCalculator from '@/components/Tools/BreakevenCalculator';
import BusinessAdvisor from '@/components/Tools/BusinessAdvisor';
import { useBusinessSelector } from '@/hooks/useBusinessSelector';
import { Badge } from '@/components/ui/badge';

const Tools = () => {
  const [activeTab, setActiveTab] = useState('competitors');
  const { businesses } = useBusinessSelector({});

  const tools = [
    {
      id: 'competitors',
      title: 'محلل المنافسين',
      icon: <BarChart className="h-5 w-5" />,
      color: 'text-primary',
      description: 'قارن نشاطك التجاري بالمنافسين وحلل نقاط القوة والضعف',
      component: <CompetitorAnalyzer />
    },
    {
      id: 'budget',
      title: 'مخطط ميزانية التسويق',
      icon: <LineChart className="h-5 w-5" />,
      color: 'text-blue-500',
      description: 'خطط وإدارة ميزانية التسويق الخاصة بك بكفاءة',
      component: <MarketingBudgetPlanner />
    },
    {
      id: 'breakeven',
      title: 'حاسبة نقطة التعادل',
      icon: <Calculator className="h-5 w-5" />,
      color: 'text-amber-500',
      description: 'احسب نقطة التعادل لنشاطك التجاري بسهولة',
      component: <BreakevenCalculator />
    },
    {
      id: 'advisor',
      title: 'مستشار الأعمال',
      icon: <Calculator className="h-5 w-5" />,
      color: 'text-green-500',
      badge: 'جديد',
      description: 'احصل على نصائح وإرشادات مخصصة لنشاطك التجاري',
      component: <BusinessAdvisor />
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">الأدوات المساعدة</h1>
        <p className="text-muted-foreground mt-1">
          مجموعة من الأدوات المساعدة لتحليل وتطوير نشاطك التجاري
        </p>
      </div>

      {businesses.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-center">لا توجد أنشطة تجارية</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-4">يرجى إنشاء نشاط تجاري أولاً للاستفادة من الأدوات المساعدة</p>
            <a href="/dashboard/new-business" className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md transition-colors">
              إنشاء نشاط تجاري
            </a>
          </CardContent>
        </Card>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-6">
            {tools.map((tool) => (
              <TabsTrigger 
                key={tool.id} 
                value={tool.id} 
                className="flex items-center gap-2"
              >
                <span className={tool.color}>{tool.icon}</span>
                <span className="hidden md:inline">{tool.title}</span>
                {tool.badge && (
                  <Badge variant="secondary" className="h-5 text-xs">
                    {tool.badge}
                  </Badge>
                )}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {tools.map((tool) => (
            <TabsContent key={tool.id} value={tool.id} className="mt-0">
              <Card className="border-none shadow-none">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className={tool.color}>{tool.icon}</span>
                    {tool.title}
                    {tool.badge && (
                      <Badge variant="secondary" className="h-5 text-xs">
                        {tool.badge}
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {tool.component}
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
};

export default Tools;
