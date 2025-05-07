
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Target, ChartPie, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ToolsSection: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          الأدوات المساعدة
        </CardTitle>
        <CardDescription>أدوات وتحليلات مفيدة لتحسين أداء نشاطك التجاري</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 border rounded-lg bg-gradient-to-br from-primary/5 to-transparent hover:shadow-sm transition-all duration-300">
          <div className="flex items-start gap-4">
            <div className="bg-primary/20 p-2 rounded-full">
              <ChartPie className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-medium">محلل نقطة التعادل</h3>
              <p className="text-sm text-muted-foreground mt-1">قم بتحليل نقطة التعادل وحساب التكاليف الثابتة والمتغيرة</p>
              <Button asChild variant="link" className="px-0 mt-2 text-primary group">
                <Link to="/dashboard/breakeven" className="flex items-center gap-1">
                  استخدام الأداة
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        <div className="p-4 border rounded-lg bg-gradient-to-br from-blue-500/5 to-transparent hover:shadow-sm transition-all duration-300">
          <div className="flex items-start gap-4">
            <div className="bg-blue-500/20 p-2 rounded-full">
              <BarChart3 className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <h3 className="font-medium">مخطط ميزانية التسويق</h3>
              <p className="text-sm text-muted-foreground mt-1">توزيع ميزانية التسويق على القنوات المختلفة بشكل فعال</p>
              <Button asChild variant="link" className="px-0 mt-2 text-primary group">
                <Link to="/dashboard/marketing" className="flex items-center gap-1">
                  استخدام الأداة
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        <div className="p-4 border rounded-lg bg-gradient-to-br from-purple-500/5 to-transparent hover:shadow-sm transition-all duration-300">
          <div className="flex items-start gap-4">
            <div className="bg-purple-500/20 p-2 rounded-full">
              <Target className="h-6 w-6 text-purple-500" />
            </div>
            <div>
              <h3 className="font-medium">تحليل المنافسين</h3>
              <p className="text-sm text-muted-foreground mt-1">قم بتحليل نقاط القوة والضعف للمنافسين في السوق</p>
              <Button asChild variant="link" className="px-0 mt-2 text-primary group">
                <Link to="/dashboard/tools" className="flex items-center gap-1">
                  استخدام الأداة
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ToolsSection;
