
import React, { useState, useEffect } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserRound, KeyRound, Settings2 } from "lucide-react";

const profileFormSchema = z.object({
  name: z.string().min(2, {
    message: "الاسم يجب أن يكون حرفين على الأقل",
  }),
  email: z.string().email({
    message: "الرجاء إدخال بريد إلكتروني صالح",
  }),
});

const passwordFormSchema = z.object({
  currentPassword: z.string().min(6, {
    message: "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
  }),
  newPassword: z.string().min(6, {
    message: "كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل",
  }),
  confirmPassword: z.string().min(6),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "كلمات المرور غير متطابقة",
  path: ["confirmPassword"],
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;
type PasswordFormValues = z.infer<typeof passwordFormSchema>;

const Settings = () => {
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [userData, setUserData] = useState<{ name: string; email: string } | null>(null);

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    const getUserData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('name, email')
          .eq('id', user.id)
          .single();

        if (profile && !error) {
          setUserData({
            name: profile.name,
            email: user.email || '',
          });

          profileForm.reset({
            name: profile.name,
            email: user.email || '',
          });
        }
      }
    };

    getUserData();
  }, []);

  const onProfileSubmit = async (data: ProfileFormValues) => {
    try {
      setProfileLoading(true);
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("لم يتم العثور على المستخدم");
      }

      // تحديث البريد الإلكتروني في Supabase Auth (إذا تغير)
      if (userData?.email !== data.email) {
        const { error: updateEmailError } = await supabase.auth.updateUser({
          email: data.email,
        });

        if (updateEmailError) throw updateEmailError;
      }

      // تحديث الملف الشخصي في قاعدة البيانات
      const { error: updateProfileError } = await supabase
        .from('profiles')
        .update({
          name: data.name,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      if (updateProfileError) throw updateProfileError;

      setUserData({
        name: data.name,
        email: data.email,
      });

      toast.success('تم تحديث الملف الشخصي بنجاح');
    } catch (error: any) {
      toast.error(`فشل تحديث الملف الشخصي: ${error.message}`);
    } finally {
      setProfileLoading(false);
    }
  };

  const onPasswordSubmit = async (data: PasswordFormValues) => {
    try {
      setPasswordLoading(true);
      
      // التحقق من كلمة المرور الحالية
      const { data: { user }, error: signInError } = await supabase.auth.signInWithPassword({
        email: userData?.email || '',
        password: data.currentPassword,
      });

      if (signInError || !user) {
        throw new Error("كلمة المرور الحالية غير صحيحة");
      }

      // تحديث كلمة المرور
      const { error: updatePasswordError } = await supabase.auth.updateUser({
        password: data.newPassword,
      });

      if (updatePasswordError) throw updatePasswordError;

      passwordForm.reset();
      toast.success('تم تحديث كلمة المرور بنجاح');
    } catch (error: any) {
      toast.error(`فشل تحديث كلمة المرور: ${error.message}`);
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">الإعدادات</h1>
        <p className="text-muted-foreground mt-2">إدارة إعدادات حسابك وتفضيلاتك</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="profile" className="flex space-x-2 space-x-reverse justify-center">
            <UserRound className="h-4 w-4 ml-2" />
            <span>الملف الشخصي</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex space-x-2 space-x-reverse justify-center">
            <KeyRound className="h-4 w-4 ml-2" />
            <span>الأمان</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2 space-x-reverse">
                <UserRound className="h-5 w-5 text-primary" />
                <CardTitle>الملف الشخصي</CardTitle>
              </div>
              <CardDescription>
                تحديث معلومات ملفك الشخصي
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...profileForm}>
                <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
                  <FormField
                    control={profileForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>الاسم الكامل</FormLabel>
                        <FormControl>
                          <Input placeholder="أدخل اسمك الكامل" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={profileForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>البريد الإلكتروني</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="example@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={profileLoading}>
                    {profileLoading ? 'جارٍ الحفظ...' : 'حفظ التغييرات'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2 space-x-reverse">
                <KeyRound className="h-5 w-5 text-primary" />
                <CardTitle>تغيير كلمة المرور</CardTitle>
              </div>
              <CardDescription>
                قم بتحديث كلمة المرور الخاصة بك
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...passwordForm}>
                <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
                  <FormField
                    control={passwordForm.control}
                    name="currentPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>كلمة المرور الحالية</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="••••••" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={passwordForm.control}
                    name="newPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>كلمة المرور الجديدة</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="••••••" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={passwordForm.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>تأكيد كلمة المرور</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="••••••" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={passwordLoading}>
                    {passwordLoading ? 'جارٍ التحديث...' : 'تحديث كلمة المرور'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2 space-x-reverse">
                <Settings2 className="h-5 w-5 text-primary" />
                <CardTitle>إعدادات الحساب</CardTitle>
              </div>
              <CardDescription>
                إدارة إعدادات حسابك
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">تنبيهات البريد الإلكتروني</h4>
                  <p className="text-sm text-muted-foreground">استلام تنبيهات على بريدك الإلكتروني</p>
                </div>
                <Button variant="outline">تعديل</Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">حذف الحساب</h4>
                  <p className="text-sm text-muted-foreground">احذف حسابك وجميع بياناتك</p>
                </div>
                <Button variant="destructive">حذف الحساب</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
