
import axios from "axios";

// إنشاء نسخة مخصصة من axios مع الإعدادات الافتراضية
const api = axios.create({
  baseURL: "/api",  // القاعدة الافتراضية لجميع الطلبات
  timeout: 10000,   // الحد الزمني للطلبات بالمللي ثانية
  headers: {
    "Content-Type": "application/json"
  }
});

// اعتراض الطلبات لإضافة رأس التوثيق إذا كان المستخدم مسجل الدخول
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// اعتراض الاستجابات للتعامل مع الأخطاء الشائعة
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // الاستجابة تم استلامها ولكن الخادم رد بكود خطأ
      if (error.response.status === 401) {
        // التعامل مع أخطاء عدم التصريح (مثلاً، تسجيل الخروج)
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    } else if (error.request) {
      // الطلب تم إرساله ولكن لم يتم استلام استجابة
      console.error("No response received:", error.request);
    } else {
      // حدث خطأ عند إعداد الطلب
      console.error("Request setup error:", error.message);
    }
    
    return Promise.reject(error);
  }
);

export default api;
