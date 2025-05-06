
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Bell, Mail, Globe, LineChart, MessageSquare, ShoppingCart } from 'lucide-react';

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  email: boolean;
  push: boolean;
  icon: React.ReactNode;
}

const defaultNotificationSettings: NotificationSetting[] = [
  {
    id: 'business_updates',
    label: 'تحديثات الأعمال',
    description: 'تنبيهات عند حدوث تغييرات في بيانات أعمالك',
    email: true,
    push: true,
    icon: <Bell className="h-5 w-5 text-primary" />
  },
  {
    id: 'marketing_reports',
    label: 'تقارير التسويق',
    description: 'تقارير دورية عن أداء حملاتك التسويقية',
    email: true,
    push: false,
    icon: <LineChart className="h-5 w-5 text-primary" />
  },
  {
    id: 'market_insights',
    label: 'رؤى السوق',
    description: 'معلومات جديدة عن سوقك المستهدف والمنافسين',
    email: false,
    push: true,
    icon: <Globe className="h-5 w-5 text-primary" />
  },
  {
    id: 'financial_alerts',
    label: 'تنبيهات مالية',
    description: 'إشعارات عند وصول مؤشرات الأداء المالي إلى حدود معينة',
    email: true,
    push: true,
    icon: <ShoppingCart className="h-5 w-5 text-primary" />
  },
  {
    id: 'system_notifications',
    label: 'إشعارات النظام',
    description: 'تحديثات النظام والصيانة والميزات الجديدة',
    email: true,
    push: false,
    icon: <MessageSquare className="h-5 w-5 text-primary" />
  }
];

const NotificationsTab = () => {
  const [notificationSettings, setNotificationSettings] = useState<NotificationSetting[]>(defaultNotificationSettings);
  const [loading, setLoading] = useState(false);
  const [loadingSettings, setLoadingSettings] = useState(true);

  useEffect(() => {
    const fetchNotificationSettings = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        if (!user) {
          setLoadingSettings(false);
          return;
        }

        // في الحالة الحقيقية، سنقوم بجلب الإعدادات من قاعدة البيانات
        // لكننا سنستخدم الإعدادات الافتراضية الآن لأغراض العرض

        // محاكاة لجلب البيانات
        setTimeout(() => {
          setLoadingSettings(false);
        }, 500);
      } catch (error) {
        console.error('Error fetching notification settings:', error);
        setLoadingSettings(false);
      }
    };

    fetchNotificationSettings();
  }, []);

  const handleToggleEmail = (id: string) => {
    setNotificationSettings(settings => 
      settings.map(setting => 
        setting.id === id 
          ? { ...setting, email: !setting.email } 
          : setting
      )
    );
  };

  const handleTogglePush = (id: string) => {
    setNotificationSettings(settings => 
      settings.map(setting => 
        setting.id === id 
          ? { ...setting, push: !setting.push } 
          : setting
      )
    );
  };

  const saveNotificationSettings = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error('يجب تسجيل الدخول لحفظ الإعدادات');
        setLoading(false);
        return;
      }

      // في الحالة الحقيقية، سنقوم بحفظ الإعدادات في قاعدة البيانات
      // لكننا سنستخدم محاكاة للحفظ الآن لأغراض العرض

      // محاكاة لحفظ البيانات
      setTimeout(() => {
        toast.success('تم حفظ إعدادات الإشعارات بنجاح');
        setLoading(false);
      }, 700);
    } catch (error) {
      console.error('Error saving notification settings:', error);
      toast.error('حدث خطأ أثناء حفظ إعدادات الإشعارات');
      setLoading(false);
    }
  };

  const handleUnsubscribeAll = () => {
    setNotificationSettings(settings => 
      settings.map(setting => ({ ...setting, email: false, push: false }))
    );
    toast.info('تم إلغاء الاشتراك في جميع الإشعارات');
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>إعدادات الإشعارات</CardTitle>
            <CardDescription>تخصيص طريقة استلام الإشعارات والتنبيهات</CardDescription>
          </div>
          <Mail className="h-6 w-6 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {loadingSettings ? (
          <div className="py-8 flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-[1fr_auto_auto] gap-4 mb-4">
              <div className="font-medium">نوع الإشعار</div>
              <div className="text-center font-medium px-4">البريد الإلكتروني</div>
              <div className="text-center font-medium px-4">إشعارات الموقع</div>
            </div>

            <Separator />

            {notificationSettings.map((setting) => (
              <div key={setting.id} className="py-4">
                <div className="grid grid-cols-[1fr_auto_auto] gap-4 items-center">
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <div className="bg-muted/40 p-2 rounded-full">{setting.icon}</div>
                    <div>
                      <p className="font-medium mb-1">{setting.label}</p>
                      <p className="text-sm text-muted-foreground">{setting.description}</p>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <Switch 
                      checked={setting.email} 
                      onCheckedChange={() => handleToggleEmail(setting.id)} 
                      aria-label={`تفعيل إشعارات البريد الإلكتروني لـ ${setting.label}`}
                    />
                  </div>
                  <div className="flex justify-center">
                    <Switch 
                      checked={setting.push} 
                      onCheckedChange={() => handleTogglePush(setting.id)} 
                      aria-label={`تفعيل إشعارات الموقع لـ ${setting.label}`}
                    />
                  </div>
                </div>
                <Separator className="mt-4" />
              </div>
            ))}

            <div className="flex justify-between items-center pt-4">
              <Button 
                variant="outline" 
                onClick={handleUnsubscribeAll}
              >
                إلغاء جميع الاشتراكات
              </Button>
              <Button 
                onClick={saveNotificationSettings} 
                disabled={loading}
              >
                {loading ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default NotificationsTab;
