
// ترجمة أسماء المفاتيح للعربية
export const translateKey = (key: string): string => {
  const translations: { [key: string]: string } = {
    income: 'الإيرادات',
    expenses: 'المصروفات',
    profit: 'الربح',
    value: 'القيمة',
    marketSize: 'حجم السوق',
    yourShare: 'حصتك السوقية',
    actual: 'الفعلي',
    target: 'المستهدف'
  };
  
  return translations[key] || key;
};
