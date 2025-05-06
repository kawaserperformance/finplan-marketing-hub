
// Default chart colors that match our theme
export const chartColors = {
  primary: '#29e45c',
  secondary: '#03062f',
  accent: '#ffde59',
  muted: '#c1c1cb',
  error: '#c60c0c',
  success: '#29e45c',
  warning: '#ffde59',
  info: '#3e3f5f',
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
