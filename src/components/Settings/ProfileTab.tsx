
import React, { useState } from 'react';
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";

interface ProfileTabProps {
  userId: string;
  initialFullName: string;
  email: string;
}

const ProfileTab = ({ userId, initialFullName, email }: ProfileTabProps) => {
  const [fullName, setFullName] = useState(initialFullName);
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userId) {
      toast.error('معرف المستخدم غير متوفر');
      return;
    }
    
    setLoading(true);
    
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ full_name: fullName })
        .eq('id', userId);
        
      if (error) {
        throw error;
      }
      
      toast.success('تم تحديث الملف الشخصي بنجاح');
    } catch (error: any) {
      console.error('Error updating profile:', error);
      toast.error(`خطأ في تحديث الملف الشخصي: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleUpdateProfile}>
      <Card>
        <CardContent className="space-y-4 p-6">
          <div className="space-y-2">
            <Label htmlFor="fullName">الاسم الكامل</Label>
            <Input 
              id="fullName" 
              value={fullName} 
              onChange={(e) => setFullName(e.target.value)}
              placeholder="أدخل اسمك الكامل" 
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">البريد الإلكتروني</Label>
            <Input 
              id="email" 
              value={email} 
              disabled 
              className="bg-muted"
            />
            <p className="text-xs text-muted-foreground">لا يمكن تغيير البريد الإلكتروني</p>
          </div>
        </CardContent>
        
        <CardFooter className="border-t p-6">
          <Button type="submit" disabled={loading || !fullName.trim()}>
            {loading ? 'جاري الحفظ...' : 'حفظ التغييرات'}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
};

export default ProfileTab;
