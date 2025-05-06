
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface ProfileTabProps {
  userId: string;
  initialFullName: string;
  email: string;
}

const ProfileTab = ({ userId, initialFullName, email }: ProfileTabProps) => {
  const [fullName, setFullName] = useState(initialFullName);
  const [loading, setLoading] = useState(false);

  const updateProfile = async () => {
    try {
      setLoading(true);
      
      if (!userId) {
        toast.error('يجب تسجيل الدخول لتحديث الملف الشخصي');
        return;
      }

      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: fullName
        })
        .eq('id', userId);

      if (error) throw error;
      
      toast.success('تم تحديث الملف الشخصي بنجاح');
    } catch (error: any) {
      toast.error(`خطأ في تحديث الملف الشخصي: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>الملف الشخصي</CardTitle>
        <CardDescription>إدارة معلومات ملفك الشخصي</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">الاسم الكامل</Label>
          <Input 
            id="name" 
            value={fullName} 
            onChange={(e) => setFullName(e.target.value)} 
            placeholder="الاسم الكامل"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="email">البريد الإلكتروني</Label>
          <Input 
            id="email" 
            type="email" 
            value={email} 
            readOnly 
            disabled 
            placeholder="البريد الإلكتروني"
          />
          <p className="text-sm text-muted-foreground">لا يمكن تغيير البريد الإلكتروني</p>
        </div>
        
        <Button 
          onClick={updateProfile} 
          disabled={loading}
        >
          {loading ? 'جاري الحفظ...' : 'حفظ التغييرات'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProfileTab;
