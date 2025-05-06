
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "sonner";

interface Business {
  id: string;
  name: string;
}

interface MarketBusinessSelectorProps {
  selectedBusinessId: string;
  setSelectedBusinessId: (id: string) => void;
  loading: boolean;
}

const MarketBusinessSelector = ({
  selectedBusinessId,
  setSelectedBusinessId,
  loading
}: MarketBusinessSelectorProps) => {
  const { user } = useAuth();
  const [businesses, setBusinesses] = useState<Business[]>([]);

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        if (!user?.id) return;

        const { data, error } = await supabase
          .from('business_info')
          .select('id, name')
          .eq('user_id', user.id);

        if (error) {
          throw error;
        }

        setBusinesses(data || []);
        if (data && data.length > 0 && !selectedBusinessId) {
          setSelectedBusinessId(data[0].id);
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات الأعمال: ${error.message}`);
      }
    };

    fetchBusinesses();
  }, [user, selectedBusinessId, setSelectedBusinessId]);

  if (businesses.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>لا يوجد أعمال تجارية</CardTitle>
          <CardDescription>
            لا يمكنك إضافة بيانات السوق حتى تقوم بإنشاء نشاط تجاري أولاً
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle>اختر النشاط التجاري</CardTitle>
        <CardDescription>
          اختر النشاط التجاري لعرض وإدارة بيانات السوق المستهدف
        </CardDescription>
      </CardHeader>
      <CardContent>
        <select
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          value={selectedBusinessId}
          onChange={(e) => setSelectedBusinessId(e.target.value)}
          disabled={loading}
        >
          {businesses.map((business) => (
            <option key={business.id} value={business.id}>
              {business.name}
            </option>
          ))}
        </select>
      </CardContent>
    </Card>
  );
};

export default MarketBusinessSelector;
