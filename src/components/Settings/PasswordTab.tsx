
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface PasswordTabProps {
  userId: string;
}

const PasswordTab = ({ userId }: PasswordTabProps) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const updatePassword = async () => {
    try {
      setLoading(true);
      
      if (!userId) {
        toast.error('يجب تسجيل الدخول لتغيير كلمة المرور');
        return;
      }

      if (newPassword !== confirmPassword) {
        toast.error('كلمات المرور الجديدة غير متطابقة');
        return;
      }

      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });
      
      if (error) throw error;
      
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success('تم تحديث كلمة المرور بنجاح');
    } catch (error: any) {
      toast.error(`خطأ في تحديث كلمة المرور: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>تغيير كلمة المرور</CardTitle>
        <CardDescription>تحديث كلمة المرور الخاصة بك</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="current-password">كلمة المرور الحالية</Label>
          <Input 
            id="current-password" 
            type="password" 
            value={currentPassword} 
            onChange={(e) => setCurrentPassword(e.target.value)} 
            placeholder="كلمة المرور الحالية"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="new-password">كلمة المرور الجديدة</Label>
          <Input 
            id="new-password" 
            type="password" 
            value={newPassword} 
            onChange={(e) => setNewPassword(e.target.value)} 
            placeholder="كلمة المرور الجديدة"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="confirm-password">تأكيد كلمة المرور</Label>
          <Input 
            id="confirm-password" 
            type="password" 
            value={confirmPassword} 
            onChange={(e) => setConfirmPassword(e.target.value)} 
            placeholder="تأكيد كلمة المرور"
          />
        </div>
        
        <Button 
          onClick={updatePassword} 
          disabled={loading || !currentPassword || !newPassword || !confirmPassword}
        >
          {loading ? 'جاري التحديث...' : 'تحديث كلمة المرور'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PasswordTab;
