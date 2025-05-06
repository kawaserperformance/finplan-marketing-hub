
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Info } from "lucide-react";
import { Label } from "@/components/ui/label";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";

interface ProductService {
  id: string;
  name: string;
  description: string | null;
  type: string | null;
  price: number;
  cost: number;
  business_id: string;
  created_at: string;
}

const Products = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<ProductService[]>([]);
  const [businesses, setBusinesses] = useState<{id: string, name: string}[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [newProduct, setNewProduct] = useState<{
    name: string;
    description: string;
    type: string;
    price: number;
    cost: number;
  }>({
    name: '',
    description: '',
    type: 'منتج',
    price: 0,
    cost: 0,
  });
  const [editingProduct, setEditingProduct] = useState<ProductService | null>(null);
  const [openDialog, setOpenDialog] = useState(false);

  // جلب قائمة الأعمال التجارية
  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        if (!user?.id) return;

        const { data, error } = await supabase
          .from('business_info')
          .select('id, name')
          .eq('user_id', user.id);

        if (error) {
          throw error;
        }

        setBusinesses(data || []);
        if (data && data.length > 0) {
          setSelectedBusinessId(data[0].id);
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات الأعمال: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, [user]);

  // جلب المنتجات والخدمات عند اختيار نشاط تجاري
  useEffect(() => {
    const fetchProducts = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('products_services')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        setProducts(data || []);
      } catch (error: any) {
        toast.error(`خطأ في جلب المنتجات والخدمات: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedBusinessId]);

  const calculateProfitMargin = (price: number, cost: number) => {
    if (cost === 0) return 0;
    return ((price - cost) / price) * 100;
  };

  const handleAddProduct = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    try {
      const { data, error } = await supabase
        .from('products_services')
        .insert({
          business_id: selectedBusinessId,
          name: newProduct.name,
          description: newProduct.description,
          type: newProduct.type,
          price: newProduct.price,
          cost: newProduct.cost,
        })
        .select();

      if (error) {
        throw error;
      }

      toast.success('تمت إضافة المنتج/الخدمة بنجاح');
      setProducts([...products, data[0]]);
      setOpenDialog(false);
      resetForm();
    } catch (error: any) {
      toast.error(`خطأ في إضافة المنتج/الخدمة: ${error.message}`);
    }
  };

  const handleUpdateProduct = async () => {
    if (!editingProduct) return;

    try {
      const { error } = await supabase
        .from('products_services')
        .update({
          name: newProduct.name,
          description: newProduct.description,
          type: newProduct.type,
          price: newProduct.price,
          cost: newProduct.cost,
        })
        .eq('id', editingProduct.id);

      if (error) {
        throw error;
      }

      toast.success('تم تحديث المنتج/الخدمة بنجاح');
      
      // تحديث المنتج في القائمة المحلية
      setProducts(products.map(p => 
        p.id === editingProduct.id ? 
        { 
          ...p, 
          name: newProduct.name,
          description: newProduct.description,
          type: newProduct.type,
          price: newProduct.price,
          cost: newProduct.cost,
        } : p
      ));
      
      setOpenDialog(false);
      setEditingProduct(null);
      resetForm();
    } catch (error: any) {
      toast.error(`خطأ في تحديث المنتج/الخدمة: ${error.message}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا المنتج/الخدمة؟')) {
      try {
        const { error } = await supabase
          .from('products_services')
          .delete()
          .eq('id', id);

        if (error) {
          throw error;
        }

        toast.success('تم حذف المنتج/الخدمة بنجاح');
        setProducts(products.filter(p => p.id !== id));
      } catch (error: any) {
        toast.error(`خطأ في حذف المنتج/الخدمة: ${error.message}`);
      }
    }
  };

  const openEditDialog = (product: ProductService) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      description: product.description || '',
      type: product.type || 'منتج',
      price: product.price,
      cost: product.cost,
    });
    setOpenDialog(true);
  };

  const resetForm = () => {
    setNewProduct({
      name: '',
      description: '',
      type: 'منتج',
      price: 0,
      cost: 0,
    });
  };

  if (loading && businesses.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">المنتجات والخدمات</h1>
        <p className="text-muted-foreground mt-2">إدارة المنتجات والخدمات الخاصة بنشاطك التجاري</p>
      </div>

      {businesses.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>لا يوجد أعمال تجارية</CardTitle>
            <CardDescription>
              لا يمكنك إضافة منتجات أو خدمات حتى تقوم بإنشاء نشاط تجاري أولاً
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>اختر النشاط التجاري</CardTitle>
              <CardDescription>
                اختر النشاط التجاري لعرض وإدارة منتجاته وخدماته
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={selectedBusinessId}
                  onChange={(e) => setSelectedBusinessId(e.target.value)}
                >
                  {businesses.map((business) => (
                    <option key={business.id} value={business.id}>
                      {business.name}
                    </option>
                  ))}
                </select>
                <Button onClick={() => { resetForm(); setOpenDialog(true); setEditingProduct(null); }} className="bg-primary text-white">
                  <Plus className="ml-2 h-4 w-4" /> إضافة منتج/خدمة
                </Button>
              </div>
            </CardContent>
          </Card>

          {selectedBusinessId && (
            <Card>
              <CardHeader>
                <CardTitle>المنتجات والخدمات</CardTitle>
                <CardDescription>
                  قائمة المنتجات والخدمات المرتبطة بالنشاط التجاري المختار
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex justify-center py-6">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                  </div>
                ) : products.length === 0 ? (
                  <div className="text-center py-6">
                    <Info className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
                    <p className="mt-2 text-muted-foreground">لا توجد منتجات أو خدمات لهذا النشاط التجاري</p>
                    <Button onClick={() => { resetForm(); setOpenDialog(true); setEditingProduct(null); }} className="mt-4 bg-primary text-white">
                      <Plus className="ml-2 h-4 w-4" /> إضافة منتج/خدمة
                    </Button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>الاسم</TableHead>
                          <TableHead>النوع</TableHead>
                          <TableHead>السعر (ريال)</TableHead>
                          <TableHead>التكلفة (ريال)</TableHead>
                          <TableHead>هامش الربح (%)</TableHead>
                          <TableHead>الإجراءات</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {products.map((product) => (
                          <TableRow key={product.id}>
                            <TableCell>{product.name}</TableCell>
                            <TableCell>{product.type || 'منتج'}</TableCell>
                            <TableCell>{product.price.toFixed(2)}</TableCell>
                            <TableCell>{product.cost.toFixed(2)}</TableCell>
                            <TableCell>{calculateProfitMargin(product.price, product.cost).toFixed(2)}%</TableCell>
                            <TableCell>
                              <div className="flex space-x-2 space-x-reverse">
                                <Button variant="ghost" size="icon" onClick={() => openEditDialog(product)} className="text-yellow-600">
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)} className="text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>{editingProduct ? 'تحرير المنتج/الخدمة' : 'إضافة منتج/خدمة جديد'}</DialogTitle>
                <DialogDescription>
                  {editingProduct ? 'تحرير معلومات المنتج/الخدمة' : 'أدخل معلومات المنتج/الخدمة الجديد'}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">الاسم</Label>
                  <Input
                    id="name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    placeholder="اسم المنتج/الخدمة"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">الوصف</Label>
                  <Input
                    id="description"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    placeholder="وصف المنتج/الخدمة"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">النوع</Label>
                  <select
                    id="type"
                    value={newProduct.type}
                    onChange={(e) => setNewProduct({ ...newProduct, type: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="منتج">منتج</option>
                    <option value="خدمة">خدمة</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">السعر (ريال)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cost">التكلفة (ريال)</Label>
                    <Input
                      id="cost"
                      type="number"
                      value={newProduct.cost}
                      onChange={(e) => setNewProduct({ ...newProduct, cost: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                </div>
                {newProduct.price > 0 && (
                  <div className="pt-2">
                    <p className="text-sm text-muted-foreground">هامش الربح: <span className="font-medium text-foreground">{calculateProfitMargin(newProduct.price, newProduct.cost).toFixed(2)}%</span></p>
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpenDialog(false)}>إلغاء</Button>
                <Button onClick={editingProduct ? handleUpdateProduct : handleAddProduct} className="bg-primary text-white">
                  {editingProduct ? 'تحديث' : 'إضافة'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  );
};

export default Products;
