import React, { useState } from 'react';
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

const NotificationsTab = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [reportNotifications, setReportNotifications] = useState(true);
  const [analyticsNotifications, setAnalyticsNotifications] = useState(false);
  const [marketingNotifications, setMarketingNotifications] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSaveNotifications = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // هنا يمكن إضافة منطق لحفظ إعدادات الإشعارات في المستقبل
    
    setTimeout(() => {
      toast.success('تم حفظ إعدادات الإشعارات بنجاح');
      setLoading(false);
    }, 1000);
  };
  
  return (
    <form onSubmit={handleSaveNotifications}>
      <Card>
        <CardContent className="space-y-6 p-6">
          <div className="space-y-4">
            <h3 className="font-medium text-lg">إعدادات الإشعارات</h3>
            
            <div className="flex items-center justify-between py-2">
              <div>
                <Label htmlFor="email-notifications" className="font-medium">إشعارات البريد الإلكتروني</Label>
                <p className="text-sm text-muted-foreground">استلام إشعارات عبر البريد الإلكتروني</p>
              </div>
              <Switch
                id="email-notifications"
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
              />
            </div>
            
            <div className="flex items-center justify-between py-2">
              <div>
                <Label htmlFor="report-notifications" className="font-medium">تقارير أسبوعية</Label>
                <p className="text-sm text-muted-foreground">استلام تقارير أسبوعية عن أداء نشاطك التجاري</p>
              </div>
              <Switch
                id="report-notifications"
                checked={reportNotifications}
                onCheckedChange={setReportNotifications}
              />
            </div>
            
            <div className="flex items-center justify-between py-2">
              <div>
                <Label htmlFor="analytics-notifications" className="font-medium">تنبيهات التحليلات</Label>
                <p className="text-sm text-muted-foreground">تنبيهات حول التغييرات المهمة في التحليلات</p>
              </div>
              <Switch
                id="analytics-notifications"
                checked={analyticsNotifications}
                onCheckedChange={setAnalyticsNotifications}
              />
            </div>
            
            <div className="flex items-center justify-between py-2">
              <div>
                <Label htmlFor="marketing-notifications" className="font-medium">نصائح تسويقية</Label>
                <p className="text-sm text-muted-foreground">اقتراحات وتوصيات لتحسين استراتيجيات التسويق</p>
              </div>
              <Switch
                id="marketing-notifications"
                checked={marketingNotifications}
                onCheckedChange={setMarketingNotifications}
              />
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="border-t p-6">
          <Button type="submit" disabled={loading}>
            {loading ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
};

export default NotificationsTab;
