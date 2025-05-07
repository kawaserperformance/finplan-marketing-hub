
import axios from 'axios';
import { supabase } from '@/integrations/supabase/client';

// إنشاء نسخة axios مع الإعدادات الافتراضية
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.yourdomain.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// إضافة اعتراض (interceptor) للطلبات لإضافة توكن المصادقة إن وجد
api.interceptors.request.use(async (config) => {
  const { data } = await supabase.auth.getSession();
  if (data.session?.access_token) {
    config.headers.Authorization = `Bearer ${data.session.access_token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// إضافة اعتراض للاستجابات للتعامل مع أخطاء HTTP بشكل موحد
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // التعامل مع الأخطاء المختلفة (401, 403, 404, 500)
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // يمكن التعامل مع خطأ عدم المصادقة هنا (مثل تسجيل الخروج)
          console.error('غير مصرح، يرجى تسجيل الدخول مجدداً');
          break;
        case 403:
          console.error('ليس لديك صلاحية الوصول إلى هذا المورد');
          break;
        case 404:
          console.error('المورد المطلوب غير موجود');
          break;
        case 500:
          console.error('خطأ في الخادم');
          break;
        default:
          console.error(`حدث خطأ: ${error.message}`);
      }
    } else if (error.request) {
      console.error('لم يتم استلام استجابة من الخادم');
    } else {
      console.error('حدث خطأ أثناء إعداد الطلب:', error.message);
    }
    return Promise.reject(error);
  }
);

export default api;
