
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
import { Plus, Pencil, Trash2, Info, Search, Filter, ArrowUpDown, Download } from "lucide-react";
import { Label } from "@/components/ui/label";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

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
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof ProductService>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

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
      setProducts([data[0], ...products]);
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

  // وظائف البحث والفرز الجديدة
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
    } else {
      // للقيم الرقمية
      const numA = Number(aValue) || 0;
      const numB = Number(bValue) || 0;
      return sortDirection === 'asc' ? numA - numB : numB - numA;
    }
  });

  const handleSort = (field: keyof ProductService) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // وظيفة لتصدير البيانات كـ CSV
  const exportToCSV = () => {
    if (products.length === 0) return;
    
    const headers = 'الاسم,النوع,السعر (ريال),التكلفة (ريال),هامش الربح (%),الوصف\n';
    const csvContent = products.map(product => (
      `"${product.name}","${product.type || 'منتج'}",${product.price},${product.cost},${calculateProfitMargin(product.price, product.cost).toFixed(2)},"${product.description || ''}"`
    )).join('\n');
    
    const blob = new Blob(['\uFEFF' + headers + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `المنتجات-والخدمات-${new Date().toLocaleDateString()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success('تم تصدير البيانات بنجاح');
  };

  if (loading && businesses.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse-brand rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-primary/10 to-transparent p-6 rounded-lg border border-border mb-6">
        <h1 className="text-3xl font-bold">المنتجات والخدمات</h1>
        <p className="text-muted-foreground mt-2">إدارة المنتجات والخدمات الخاصة بنشاطك التجاري</p>
      </div>

      {businesses.length === 0 ? (
        <Card className="hover-lift">
          <CardHeader>
            <CardTitle className="text-gradient">لا يوجد أعمال تجارية</CardTitle>
            <CardDescription>
              لا يمكنك إضافة منتجات أو خدمات حتى تقوم بإنشاء نشاط تجاري أولاً
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="btn-primary">
              <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card className="hover-lift">
            <CardHeader className="pb-3">
              <CardTitle className="text-gradient">اختر النشاط التجاري</CardTitle>
              <CardDescription>
                اختر النشاط التجاري لعرض وإدارة منتجاته وخدماته
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="col-span-2">
                  <select
                    className="input-standard"
                    value={selectedBusinessId}
                    onChange={(e) => setSelectedBusinessId(e.target.value)}
                  >
                    {businesses.map((business) => (
                      <option key={business.id} value={business.id}>
                        {business.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Button onClick={() => { resetForm(); setOpenDialog(true); setEditingProduct(null); }} className="w-full bg-primary text-white hover-glow">
                    <Plus className="ml-2 h-4 w-4" /> إضافة منتج/خدمة
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {selectedBusinessId && (
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-gradient">المنتجات والخدمات</CardTitle>
                    <CardDescription>
                      قائمة المنتجات والخدمات المرتبطة بالنشاط التجاري المختار
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="outline" 
                            onClick={exportToCSV}
                            disabled={products.length === 0}
                            className="hover-scale"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>تصدير البيانات</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <div className="relative max-w-sm">
                      <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="البحث..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pr-9 input-standard"
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex justify-center py-6">
                    <div className="animate-pulse-brand rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                  </div>
                ) : products.length === 0 ? (
                  <div className="text-center py-12 bg-muted/10 rounded-lg border border-dashed border-muted animate-fade-in">
                    <Info className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
                    <p className="mt-4 text-lg font-medium">لا توجد منتجات أو خدمات لهذا النشاط التجاري</p>
                    <p className="mt-2 text-muted-foreground">أضف منتجاتك وخدماتك لتتمكن من إدارتها وتحليلها</p>
                    <Button onClick={() => { resetForm(); setOpenDialog(true); setEditingProduct(null); }} className="mt-6 bg-primary text-white hover-glow">
                      <Plus className="ml-2 h-4 w-4" /> إضافة منتج/خدمة
                    </Button>
                  </div>
                ) : (
                  <div className="overflow-x-auto table-container animate-fade-in">
                    <Table>
                      <TableHeader className="table-header">
                        <TableRow>
                          <TableHead className="cursor-pointer" onClick={() => handleSort('name')}>
                            <div className="flex items-center">
                              الاسم
                              {sortField === 'name' && (
                                <ArrowUpDown className="mr-1 h-4 w-4" />
                              )}
                            </div>
                          </TableHead>
                          <TableHead className="cursor-pointer" onClick={() => handleSort('type')}>
                            <div className="flex items-center">
                              النوع
                              {sortField === 'type' && (
                                <ArrowUpDown className="mr-1 h-4 w-4" />
                              )}
                            </div>
                          </TableHead>
                          <TableHead className="cursor-pointer" onClick={() => handleSort('price')}>
                            <div className="flex items-center">
                              السعر (ريال)
                              {sortField === 'price' && (
                                <ArrowUpDown className="mr-1 h-4 w-4" />
                              )}
                            </div>
                          </TableHead>
                          <TableHead className="cursor-pointer" onClick={() => handleSort('cost')}>
                            <div className="flex items-center">
                              التكلفة (ريال)
                              {sortField === 'cost' && (
                                <ArrowUpDown className="mr-1 h-4 w-4" />
                              )}
                            </div>
                          </TableHead>
                          <TableHead>هامش الربح (%)</TableHead>
                          <TableHead>الإجراءات</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {sortedProducts.map((product) => (
                          <TableRow key={product.id} className="table-row">
                            <TableCell className="font-medium">{product.name}</TableCell>
                            <TableCell>
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                product.type === 'منتج' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary-foreground'
                              }`}>
                                {product.type || 'منتج'}
                              </span>
                            </TableCell>
                            <TableCell>{product.price.toFixed(2)}</TableCell>
                            <TableCell>{product.cost.toFixed(2)}</TableCell>
                            <TableCell>
                              <span className={`font-medium ${
                                calculateProfitMargin(product.price, product.cost) > 30 
                                  ? 'text-green-600' 
                                  : calculateProfitMargin(product.price, product.cost) > 15
                                    ? 'text-amber-600'
                                    : 'text-red-600'
                              }`}>
                                {calculateProfitMargin(product.price, product.cost).toFixed(2)}%
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2 space-x-reverse">
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button variant="ghost" size="icon" onClick={() => openEditDialog(product)} className="text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/30 hover-scale">
                                        <Pencil className="h-4 w-4" />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>تعديل</p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>

                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)} className="text-destructive hover:bg-destructive/10 hover-scale">
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>حذف</p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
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
            <DialogContent className="sm:max-w-[500px] animate-scale-in">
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
                    className="input-standard"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">الوصف</Label>
                  <Input
                    id="description"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    placeholder="وصف المنتج/الخدمة"
                    className="input-standard"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">النوع</Label>
                  <select
                    id="type"
                    value={newProduct.type}
                    onChange={(e) => setNewProduct({ ...newProduct, type: e.target.value })}
                    className="input-standard"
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
                      className="input-standard"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cost">التكلفة (ريال)</Label>
                    <Input
                      id="cost"
                      type="number"
                      value={newProduct.cost}
                      onChange={(e) => setNewProduct({ ...newProduct, cost: parseFloat(e.target.value) || 0 })}
                      className="input-standard"
                    />
                  </div>
                </div>
                {newProduct.price > 0 && (
                  <div className="py-3 px-4 bg-muted/20 rounded-lg border border-border animate-fade-in">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">هامش الربح:</span>
                      <span className={`font-bold ${
                        calculateProfitMargin(newProduct.price, newProduct.cost) > 30 
                          ? 'text-green-600' 
                          : calculateProfitMargin(newProduct.price, newProduct.cost) > 15
                            ? 'text-amber-600'
                            : 'text-red-600'
                      }`}>
                        {calculateProfitMargin(newProduct.price, newProduct.cost).toFixed(2)}%
                      </span>
                    </div>
                    <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${
                          calculateProfitMargin(newProduct.price, newProduct.cost) > 30 
                            ? 'bg-green-600' 
                            : calculateProfitMargin(newProduct.price, newProduct.cost) > 15
                              ? 'bg-amber-600'
                              : 'bg-red-600'
                        }`}
                        style={{ width: `${Math.min(calculateProfitMargin(newProduct.price, newProduct.cost), 100)}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
              <DialogFooter className="flex justify-between">
                <Button variant="outline" onClick={() => setOpenDialog(false)}>إلغاء</Button>
                <Button onClick={editingProduct ? handleUpdateProduct : handleAddProduct} className="bg-primary hover:bg-primary/90 text-white btn-primary">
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
