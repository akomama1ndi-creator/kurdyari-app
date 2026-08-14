// Design tokens — inspired by the Kurdish flag & Zagros mountain landscape,
// deliberately muted/earthy rather than a literal flag palette.
export const colors = {
  mountainGreen: '#1B4332', // deep pine — headers, primary surfaces
  mountainGreenDark: '#122E22',
  sunGold: '#E8A33D', // Roj sun — accents, live badge, active states
  clayRed: '#9E3B3B', // muted terracotta — losses, alerts, secondary accent
  stoneCream: '#F3ECE0', // warm background
  cardCream: '#FFFDF9',
  inkCharcoal: '#211C16', // primary text
  inkFaded: '#6B6155', // secondary text
  mistGreen: '#7C9C95', // muted teal-green — dividers, inactive states
  hairline: '#E4DACB',
};

export const fonts = {
  display: 'NotoKufiArabic_700Bold', // headlines, scores, badges
  displayMedium: 'NotoKufiArabic_500Medium',
  body: 'Vazirmatn_400Regular', // paragraphs, labels
  bodyMedium: 'Vazirmatn_500Medium',
  bodyBold: 'Vazirmatn_700Bold',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 22,
  pill: 999,
};

export const shadow = {
  card: {
    shadowColor: '#1B4332',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  raised: {
    shadowColor: '#1B4332',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 6,
  },
};
