
import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

// استيراد المكونات
import ProfileTab from '@/components/Settings/ProfileTab';
import PasswordTab from '@/components/Settings/PasswordTab';
import NotificationsTab from '@/components/Settings/NotificationsTab';
import CurrencyTab from '@/components/Settings/CurrencyTab';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

const Settings = () => {
  const { user } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      // استرجاع معلومات المستخدم من جدول الملفات الشخصية
      const fetchProfile = async () => {
        setLoading(true);
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('full_name')
            .eq('id', user.id)
            .single();

          if (error) {
            console.error('Error fetching profile:', error);
            toast.error('حدث خطأ أثناء جلب بيانات الملف الشخصي');
            return;
          }

          if (data) {
            setFullName(data.full_name || '');
          }
        } catch (error) {
          console.error('Error:', error);
          toast.error('حدث خطأ غير متوقع');
        } finally {
          setLoading(false);
        }
      };

      setEmail(user.email || '');
      fetchProfile();
    }
  }, [user]);

  if (loading && !fullName) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-title mb-6">إعدادات الحساب</h1>
      
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="profile">الملف الشخصي</TabsTrigger>
          <TabsTrigger value="password">كلمة المرور</TabsTrigger>
          <TabsTrigger value="notifications">الإشعارات</TabsTrigger>
          <TabsTrigger value="currency">العملة</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile" className="space-y-4">
          {user ? (
            <ProfileTab 
              userId={user.id} 
              initialFullName={fullName} 
              email={email} 
            />
          ) : (
            <Card>
              <CardContent className="p-6 text-center text-muted-foreground">
                يرجى تسجيل الدخول للوصول إلى إعدادات الملف الشخصي
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="password" className="space-y-4">
          {user ? (
            <PasswordTab userId={user.id} />
          ) : (
            <Card>
              <CardContent className="p-6 text-center text-muted-foreground">
                يرجى تسجيل الدخول لتغيير كلمة المرور
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="notifications" className="space-y-4">
          <NotificationsTab />
        </TabsContent>

        <TabsContent value="currency" className="space-y-4">
          {user ? (
            <CurrencyTab />
          ) : (
            <Card>
              <CardContent className="p-6 text-center text-muted-foreground">
                يرجى تسجيل الدخول لتغيير إعدادات العملة
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
