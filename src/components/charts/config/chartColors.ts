
// Default chart colors that match our brand
export const chartColors = {
  primary: '#29e45c',   // الأخضر
  secondary: '#03062f', // الأزرق الداكن
  accent: '#ffde59',    // الأصفر
  muted: '#c1c1cb',     // الرمادي
  error: '#c60c0c',     // الأحمر
  success: '#29e45c',   // الأخضر
  warning: '#ffde59',   // الأصفر
  info: '#3e3f5f',      // الأرجواني
};

// Preset color schemes for different chart types
export const colorSchemes = {
  funnel: [chartColors.primary, chartColors.secondary, chartColors.accent],
  financial: [chartColors.primary, chartColors.error, chartColors.info],
  market: [chartColors.primary, chartColors.muted, chartColors.warning],
  comparisons: [chartColors.primary, chartColors.secondary, chartColors.accent, chartColors.muted]
};

// Get a color by index with fallback to preset colors
export const getColorByIndex = (index: number, scheme: keyof typeof colorSchemes = 'funnel'): string => {
  const colors = colorSchemes[scheme];
  return colors[index % colors.length];
};

