
import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';

// استيراد المكونات الجديدة
import ProfileTab from '@/components/Settings/ProfileTab';
import PasswordTab from '@/components/Settings/PasswordTab';
import NotificationsTab from '@/components/Settings/NotificationsTab';

const Settings = () => {
  const { user } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (user) {
      // استرجاع معلومات المستخدم من جدول الملفات الشخصية
      const fetchProfile = async () => {
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('full_name')
            .eq('id', user.id)
            .single();

          if (error) {
            console.error('Error fetching profile:', error);
            return;
          }

          if (data) {
            setFullName(data.full_name || '');
          }
        } catch (error) {
          console.error('Error:', error);
        }
      };

      setEmail(user.email || '');
      fetchProfile();
    }
  }, [user]);

  return (
    <div className="space-y-6">
      <h1 className="text-title mb-6">إعدادات الحساب</h1>
      
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">الملف الشخصي</TabsTrigger>
          <TabsTrigger value="password">كلمة المرور</TabsTrigger>
          <TabsTrigger value="notifications">الإشعارات</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile" className="space-y-4 mt-6">
          <ProfileTab 
            userId={user?.id || ''} 
            initialFullName={fullName} 
            email={email} 
          />
        </TabsContent>
        
        <TabsContent value="password" className="space-y-4 mt-6">
          <PasswordTab userId={user?.id || ''} />
        </TabsContent>
        
        <TabsContent value="notifications" className="space-y-4 mt-6">
          <NotificationsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
