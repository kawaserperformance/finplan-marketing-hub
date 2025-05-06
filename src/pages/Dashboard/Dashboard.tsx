
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, ArrowRight, Package, Users, PieChart, TrendingUp } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

interface BusinessInfo {
  id: string;
  name: string;
  description: string | null;
  legal_structure: string | null;
  establishment_date: string | null;
}

const Dashboard = () => {
  const { user } = useAuth();
  const [businessList, setBusinessList] = useState<BusinessInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        setLoading(true);
        if (!user?.id) return;

        const { data, error } = await supabase
          .from('business_info')
          .select('*')
          .eq('user_id', user.id);

        if (error) {
          throw error;
        }

        setBusinessList(data || []);
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات الأعمال: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">لوحة التحكم</h1>
        <p className="text-muted-foreground mt-2">أهلاً بك في نظام تحليل الأعمال</p>
      </div>

      {businessList.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>لا يوجد أعمال</CardTitle>
            <CardDescription>
              قم بإضافة نشاط تجاري جديد للبدء في تحليله
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link to="/dashboard/new-business">
                <PlusCircle className="ml-2 h-4 w-4" /> إضافة نشاط تجاري جديد
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">الأنشطة التجارية</h2>
            <Button asChild size="sm">
              <Link to="/dashboard/new-business">
                <PlusCircle className="ml-2 h-4 w-4" /> إضافة نشاط تجاري
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {businessList.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        </div>
      )}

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
    </div>
  );
};

const BusinessCard = ({ business }: { business: BusinessInfo }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{business.name}</CardTitle>
        <CardDescription>{business.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-muted-foreground">الهيكل القانوني:</span>
            <span>{business.legal_structure || 'غير محدد'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">تاريخ التأسيس:</span>
            <span>
              {business.establishment_date 
                ? new Date(business.establishment_date).toLocaleDateString('ar-SA') 
                : 'غير محدد'}
            </span>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button asChild size="sm" variant="outline">
            <Link to={`/dashboard/business/${business.id}`}>
              عرض التفاصيل
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default Dashboard;
