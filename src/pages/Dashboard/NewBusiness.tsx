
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
import { ArrowRight, PlusCircle } from 'lucide-react';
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
      
      // إنشاء نشاط تجاري جديد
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
    <div className="space-y-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-title mb-2">إضافة نشاط تجاري جديد</h1>
        <p className="text-subtitle">أدخل معلومات النشاط التجاري الأساسية لبدء التحليل والتخطيط</p>
      </div>

      <Card className="max-w-2xl mx-auto border-border shadow-md hover:shadow-lg transition-shadow duration-300">
        <form onSubmit={handleSubmit}>
          <CardHeader className="space-y-1 border-b pb-7">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mr-3">
                <PlusCircle className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-xl">معلومات النشاط التجاري</CardTitle>
                <CardDescription className="text-muted-foreground mt-1">أدخل المعلومات الأساسية للنشاط التجاري</CardDescription>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6 pt-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base font-medium">اسم النشاط التجاري</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="أدخل اسم النشاط التجاري"
                className="border-input focus:border-primary transition-colors"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-base font-medium">وصف النشاط التجاري</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="أدخل وصفًا موجزًا للنشاط التجاري"
                className="border-input focus:border-primary transition-colors min-h-[120px]"
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="legal-structure" className="text-base font-medium">الهيكل القانوني</Label>
              <Select 
                value={legalStructure || ""} 
                onValueChange={(value: string) => {
                  if (value === 'فردية' || value === 'تضامنية' || value === 'ذات مسؤولية محدودة' || value === 'مساهمة') {
                    setLegalStructure(value as LegalStructureType);
                  } else if (value === "") {
                    setLegalStructure(null);
                  }
                }}
              >
                <SelectTrigger id="legal-structure" className="border-input focus:border-primary transition-colors">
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
              <Label htmlFor="establishment-date" className="text-base font-medium">تاريخ التأسيس</Label>
              <Input
                id="establishment-date"
                type="date"
                value={establishmentDate}
                onChange={(e) => setEstablishmentDate(e.target.value)}
                className="border-input focus:border-primary transition-colors"
              />
            </div>
          </CardContent>
          
          <CardFooter className="flex justify-between pt-4 border-t">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => navigate('/dashboard')}
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
            >
              إلغاء
            </Button>
            <Button 
              type="submit" 
              disabled={loading}
              className="bg-primary text-white hover:bg-primary/90 transition-colors"
            >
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
