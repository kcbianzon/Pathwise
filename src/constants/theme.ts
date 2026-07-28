export const theme = {
  colors: {
    primary: '#2563EB',
    primaryLight: '#DBEAFE',
    background: '#F5F7FA',
    surface: '#FFFFFF',
    border: '#E5E7EB',
    text: '#111827',
    textSecondary: '#6B7280',
    textMuted: '#9CA3AF',
    danger: '#EF4444',
    success: '#10B981',
  },
  spacing: {
    screen: 20,
    card: 16,
  },
  radius: {
    card: 16,
    button: 12,
    chip: 999,
  },
} as const;

export type Theme = typeof theme;
