
/**
 * Utility functions for exporting charts as images
 */

/**
 * Exports a chart element as an image file
 * @param chartId - The ID of the chart container element
 * @param fileName - The name for the downloaded file (without extension)
 */
export const exportChartAsImage = (chartId: string, fileName: string = 'chart'): void => {
  try {
    const chartContainer = document.getElementById(chartId);
    
    if (!chartContainer) {
      throw new Error(`Chart element with ID "${chartId}" not found`);
    }
    
    // Use html2canvas to convert the chart to an image
    import('html2canvas').then(({ default: html2canvas }) => {
      html2canvas(chartContainer, { 
        backgroundColor: null,
        scale: 2, // Higher quality
        logging: false,
        allowTaint: true,
        useCORS: true
      }).then((canvas) => {
        // Create a download link
        const link = document.createElement('a');
        link.download = `${fileName}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    }).catch(error => {
      console.error('Error loading html2canvas:', error);
    });
  } catch (error) {
    console.error('Error exporting chart:', error);
  }
};
