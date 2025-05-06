
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  PieChart as PieChartIcon, 
  Users, 
  TrendingUp, 
  BarChart3,
  Info
} from "lucide-react";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface MarketInfo {
  id: string;
  business_id: string;
  target_market: string | null;
  competitors: string | null;
  market_size: number | null;
  market_share: number | null;
  created_at: string;
  updated_at: string;
}

const Market = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [businesses, setBusinesses] = useState<{id: string, name: string}[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [marketInfo, setMarketInfo] = useState<MarketInfo | null>(null);
  const [formData, setFormData] = useState({
    target_market: '',
    competitors: '',
    market_size: 0,
    market_share: 0,
  });

  const COLORS = ['#29e45c', '#e0e0e0'];

  // جلب قائمة الأعمال التجارية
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
        if (data && data.length > 0) {
          setSelectedBusinessId(data[0].id);
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات الأعمال: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, [user]);

  // جلب بيانات السوق المستهدف عند اختيار نشاط تجاري
  useEffect(() => {
    const fetchMarketInfo = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('market_info')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .maybeSingle();

        if (error) {
          throw error;
        }

        setMarketInfo(data);
        if (data) {
          setFormData({
            target_market: data.target_market || '',
            competitors: data.competitors || '',
            market_size: data.market_size || 0,
            market_share: data.market_share || 0,
          });
        } else {
          setFormData({
            target_market: '',
            competitors: '',
            market_size: 0,
            market_share: 0,
          });
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات السوق: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchMarketInfo();
  }, [selectedBusinessId]);

  const handleSave = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      if (marketInfo) {
        // تحديث البيانات الموجودة
        const { error } = await supabase
          .from('market_info')
          .update({
            target_market: formData.target_market,
            competitors: formData.competitors,
            market_size: formData.market_size,
            market_share: formData.market_share,
          })
          .eq('id', marketInfo.id);

        if (error) {
          throw error;
        }

        toast.success('تم تحديث بيانات السوق بنجاح');
      } else {
        // إنشاء بيانات جديدة
        const { data, error } = await supabase
          .from('market_info')
          .insert({
            business_id: selectedBusinessId,
            target_market: formData.target_market,
            competitors: formData.competitors,
            market_size: formData.market_size,
            market_share: formData.market_share,
          })
          .select();

        if (error) {
          throw error;
        }

        setMarketInfo(data[0]);
        toast.success('تم حفظ بيانات السوق بنجاح');
      }
    } catch (error: any) {
      toast.error(`خطأ في حفظ بيانات السوق: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const marketShareData = [
    { name: 'حصتك السوقية', value: formData.market_share },
    { name: 'المنافسون', value: 100 - formData.market_share },
  ];

  if (loading && businesses.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">السوق المستهدف</h1>
        <p className="text-muted-foreground mt-2">تحليل السوق المستهدف والمنافسين</p>
      </div>

      {businesses.length === 0 ? (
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
      ) : (
        <>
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
              >
                {businesses.map((business) => (
                  <option key={business.id} value={business.id}>
                    {business.name}
                  </option>
                ))}
              </select>
            </CardContent>
          </Card>

          {loading ? (
            <div className="flex justify-center py-6">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Users className="h-5 w-5 text-primary" />
                      <CardTitle>السوق المستهدف</CardTitle>
                    </div>
                    <CardDescription>
                      صف السوق المستهدف لنشاطك التجاري
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="target_market">وصف السوق المستهدف</Label>
                        <Textarea
                          id="target_market"
                          value={formData.target_market}
                          onChange={(e) => setFormData({ ...formData, target_market: e.target.value })}
                          placeholder="صف السوق المستهدف لنشاطك التجاري..."
                          rows={5}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      <CardTitle>المنافسون</CardTitle>
                    </div>
                    <CardDescription>
                      حدد المنافسين الرئيسيين في السوق
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="competitors">وصف المنافسين</Label>
                        <Textarea
                          id="competitors"
                          value={formData.competitors}
                          onChange={(e) => setFormData({ ...formData, competitors: e.target.value })}
                          placeholder="صف المنافسين الرئيسيين في السوق..."
                          rows={5}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <BarChart3 className="h-5 w-5 text-primary" />
                      <CardTitle>حجم السوق والحصة السوقية</CardTitle>
                    </div>
                    <CardDescription>
                      حدد حجم السوق المستهدف والحصة السوقية المتوقعة
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="market_size">حجم السوق (بالريال)</Label>
                        <Input
                          id="market_size"
                          type="number"
                          value={formData.market_size}
                          onChange={(e) => setFormData({ ...formData, market_size: parseFloat(e.target.value) || 0 })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="market_share">الحصة السوقية المتوقعة (%)</Label>
                        <Input
                          id="market_share"
                          type="number"
                          min="0"
                          max="100"
                          value={formData.market_share}
                          onChange={(e) => {
                            const value = parseFloat(e.target.value);
                            setFormData({ ...formData, market_share: value > 100 ? 100 : value < 0 ? 0 : value || 0 });
                          }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <PieChartIcon className="h-5 w-5 text-primary" />
                      <CardTitle>الحصة السوقية</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {formData.market_share > 0 ? (
                      <div className="h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={marketShareData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                            >
                              {marketShareData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(value) => `${value}%`} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-[220px] text-center">
                        <Info className="h-8 w-8 text-muted-foreground opacity-50 mb-2" />
                        <p className="text-muted-foreground">أدخل حصتك السوقية المتوقعة لعرض الرسم البياني</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardFooter className="flex justify-end pt-6">
                  <Button onClick={handleSave} disabled={saving} className="bg-primary text-white">
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white ml-2"></div>
                        جاري الحفظ...
                      </>
                    ) : (
                      'حفظ بيانات السوق'
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Market;
