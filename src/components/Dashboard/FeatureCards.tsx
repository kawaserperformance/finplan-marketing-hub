
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Users, PieChart, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 dark:from-blue-950 dark:to-blue-900 dark:border-blue-800">
        <CardHeader>
          <Package className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          <CardTitle className="mt-2">المنتجات والخدمات</CardTitle>
          <CardDescription>إدارة المنتجات والخدمات الخاصة بنشاطك التجاري</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild variant="outline" className="w-full justify-between">
            <Link to="/dashboard/products">
              الذهاب إلى المنتجات <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
      
      <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 dark:from-green-950 dark:to-green-900 dark:border-green-800">
        <CardHeader>
          <Users className="h-8 w-8 text-green-600 dark:text-green-400" />
          <CardTitle className="mt-2">السوق المستهدف</CardTitle>
          <CardDescription>تحليل السوق المستهدف والمنافسين</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild variant="outline" className="w-full justify-between">
            <Link to="/dashboard/market">
              تحليل السوق <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
      
      <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 dark:from-purple-950 dark:to-purple-900 dark:border-purple-800">
        <CardHeader>
          <PieChart className="h-8 w-8 text-purple-600 dark:text-purple-400" />
          <CardTitle className="mt-2">الخطة المالية</CardTitle>
          <CardDescription>تحليل التكاليف والربحية والعائد على الاستثمار</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild variant="outline" className="w-full justify-between">
            <Link to="/dashboard/financial">
              الخطة المالية <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
      
      <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 dark:from-orange-950 dark:to-orange-900 dark:border-orange-800">
        <CardHeader>
          <TrendingUp className="h-8 w-8 text-orange-600 dark:text-orange-400" />
          <CardTitle className="mt-2">استراتيجية التسويق</CardTitle>
          <CardDescription>تخطيط ميزانية التسويق وتحليل القنوات</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild variant="outline" className="w-full justify-between">
            <Link to="/dashboard/marketing">
              استراتيجية التسويق <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default FeatureCards;
