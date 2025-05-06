
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { ArrowRight } from 'lucide-react';
import { Database } from '@/integrations/supabase/types';

type LegalStructureType = Database['public']['Enums']['legal_structure'];

const NewBusiness = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  // بيانات النشاط التجاري
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [legalStructure, setLegalStructure] = useState<LegalStructureType | null>(null);
  const [establishmentDate, setEstablishmentDate] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user?.id) {
      toast.error('يجب تسجيل الدخول لإضافة نشاط تجاري');
      return;
    }

    try {
      setLoading(true);
      
      // إنشاء نشاط تجاري جديد - تم تصحيح أخطاء الإدخال هنا
      const { data, error } = await supabase
        .from('business_info')
        .insert({
          user_id: user.id,
          name,
          description,
          legal_structure: legalStructure,
          establishment_date: establishmentDate || null
        })
        .select()
        .single();
      
      if (error) {
        throw error;
      }

      toast.success('تم إضافة النشاط التجاري بنجاح');
      navigate(`/dashboard/business/${data.id}`);
    } catch (error: any) {
      toast.error(`خطأ في إضافة النشاط التجاري: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">إضافة نشاط تجاري جديد</h1>
        <p className="text-muted-foreground mt-1">أدخل معلومات النشاط التجاري الأساسية</p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>معلومات النشاط التجاري</CardTitle>
            <CardDescription>أدخل المعلومات الأساسية للنشاط التجاري</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">اسم النشاط التجاري</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="أدخل اسم النشاط التجاري"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">وصف النشاط التجاري</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="أدخل وصفًا موجزًا للنشاط التجاري"
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="legal-structure">الهيكل القانوني</Label>
              <Select 
                value={legalStructure || ""} 
                onValueChange={(value: string) => {
                  // التحقق من أن القيمة هي واحدة من القيم المقبولة
                  if (value === 'فردية' || value === 'تضامنية' || value === 'ذات مسؤولية محدودة' || value === 'مساهمة') {
                    setLegalStructure(value as LegalStructureType);
                  } else if (value === "") {
                    setLegalStructure(null);
                  }
                }}
              >
                <SelectTrigger id="legal-structure">
                  <SelectValue placeholder="اختر الهيكل القانوني" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="فردية">فردية</SelectItem>
                  <SelectItem value="تضامنية">تضامنية</SelectItem>
                  <SelectItem value="ذات مسؤولية محدودة">ذات مسؤولية محدودة</SelectItem>
                  <SelectItem value="مساهمة">مساهمة</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="establishment-date">تاريخ التأسيس</Label>
              <Input
                id="establishment-date"
                type="date"
                value={establishmentDate}
                onChange={(e) => setEstablishmentDate(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={() => navigate('/dashboard')}>
              إلغاء
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'جاري الإضافة...' : 'إضافة النشاط التجاري'}
              {!loading && <ArrowRight className="mr-2 h-4 w-4" />}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default NewBusiness;
