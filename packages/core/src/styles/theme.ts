export const theme = {
  colors: {
    bg: {
      primary: '#FAF8F5',
      secondary: '#F2EFE9',
      surface: '#FFFFFF',
      muted: '#E6E1D8',
      hover: '#EFECE5',
    },
    text: {
      primary: '#2B2A28',
      secondary: '#666158',
      muted: '#9E988D',
      inverse: '#FFFFFF',
    },
    accent: {
      teal: '#0D766E',
      tealLight: '#F0FDFA',
      tealBorder: '#99F6E4',
      tealDark: '#115E59',
    },
    state: {
      draft: {
        bg: '#FEF9C3',
        text: '#854D0E',
        border: '#FDE047',
      },
      approved: {
        bg: '#DCFCE7',
        text: '#166534',
        border: '#86EFAC',
      },
      conflict: {
        bg: '#FEE2E2',
        text: '#991B1B',
        border: '#FCA5A5',
      },
      stale: {
        bg: '#F3F4F6',
        text: '#4B5563',
        border: '#D1D5DB',
      },
    },
    border: {
      subtle: '#E6E1D8',
      strong: '#CDC7BC',
    },
    overlay: {
      backdrop: 'rgba(43, 42, 40, 0.45)',
    },
    tone: {
      neutral: {
        bg: '#F2EFE9',
        text: '#2B2A28',
        border: '#E6E1D8',
      },
      accent: {
        bg: '#F0FDFA',
        text: '#0D766E',
        border: '#99F6E4',
      },
      info: {
        bg: '#EFF6FF',
        text: '#1D4ED8',
        border: '#BFDBFE',
      },
      success: {
        bg: '#DCFCE7',
        text: '#166534',
        border: '#86EFAC',
      },
      warning: {
        bg: '#FEF9C3',
        text: '#854D0E',
        border: '#FDE047',
      },
      danger: {
        bg: '#FEE2E2',
        text: '#991B1B',
        border: '#FCA5A5',
      },
    },
  },
  radii: {
    xs: '3px',
    sm: '4px',
    md: '6px',
    lg: '8px',
    xl: '12px',
    full: '9999px',
  },
  typography: {
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontMono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    sizes: {
      xs: '11px',
      sm: '12px',
      base: '13px',
      md: '14px',
      lg: '16px',
      xl: '18px',
    },
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  shadows: {
    card: '0 1px 3px rgba(43, 42, 40, 0.05)',
    elevated: '0 4px 6px -1px rgba(43, 42, 40, 0.08), 0 2px 4px -2px rgba(43, 42, 40, 0.05)',
    modal: '0 16px 40px rgba(43, 42, 40, 0.18), 0 4px 12px rgba(43, 42, 40, 0.08)',
  },
  zIndex: {
    base: 0,
    dropdown: 20,
    sticky: 30,
    modal: 50,
    tooltip: 60,
  },
} as const;

export type Theme = typeof theme;
export type Tone = keyof typeof theme.colors.tone;
