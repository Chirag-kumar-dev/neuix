/**
 * Primitive design tokens (no CSS framework).
 */
export const neuixColors = {
  primary: '#2563eb',
  primaryHover: '#1d4ed8',
  secondaryBg: '#4b5563',
  secondaryHover: '#374151',
  outlineBorder: '#2563eb',
  outlineText: '#1d4ed8',
  outlineHoverBg: '#eff6ff',
  white: '#ffffff',
} as const;

export type NeuixColorToken = keyof typeof neuixColors;
