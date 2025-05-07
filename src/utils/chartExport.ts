
import html2canvas from 'html2canvas';
import { toast } from 'sonner';

/**
 * Exports a chart element as an image
 * @param elementId ID of the chart element to export
 * @param fileName Name for the exported file (without extension)
 * @returns Promise that resolves when the export is complete
 */
export const exportChartAsImage = async (elementId: string, fileName: string = 'chart') => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error(`Element with ID ${elementId} not found`);
    }

    // Create canvas from the element
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 2, // Higher scale for better quality
      logging: false,
      useCORS: true,
    });

    // Convert canvas to data URL
    const dataUrl = canvas.toDataURL('image/png');
    
    // Create a download link
    const link = document.createElement('a');
    link.download = `${fileName}.png`;
    link.href = dataUrl;
    link.click();
    
    toast.success('تم تصدير المخطط بنجاح');
    return true;
  } catch (error) {
    console.error('Error exporting chart:', error);
    toast.error('حدث خطأ أثناء تصدير المخطط');
    return false;
  }
};
