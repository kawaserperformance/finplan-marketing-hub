
import React from 'react';
import ParameterAnalytics from './ParameterAnalytics';

// هذا الملف يستورد الصفحة الرئيسية للتحليلات
// استخدمنا هذه الطريقة لضمان أن الصفحة الأصلية مغلفة بمزود السياق ParametersProvider
const ParameterAnalyticsContent = () => {
  return <ParameterAnalytics />;
};

export default ParameterAnalyticsContent;
