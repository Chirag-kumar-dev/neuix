import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';
import { neuixColors } from '@neuix/tokens';

const sizePadding = { sm: '6px 12px', md: '8px 16px', lg: '12px 24px' } as const;
const sizeFont = { sm: '0.875rem', md: '1rem', lg: '1.125rem' } as const;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: keyof typeof sizePadding;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  style,
  type = 'button',
  ...props
}: ButtonProps) {
  const base: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 500,
    borderRadius: '6px',
    cursor: 'pointer',
    border: 'none',
    padding: sizePadding[size],
    fontSize: sizeFont[size],
    fontFamily: 'system-ui, sans-serif',
  };

  const variants: Record<NonNullable<ButtonProps['variant']>, CSSProperties> = {
    primary: { backgroundColor: neuixColors.primary, color: neuixColors.white },
    secondary: { backgroundColor: neuixColors.secondaryBg, color: neuixColors.white },
    outline: {
      backgroundColor: 'transparent',
      color: neuixColors.outlineText,
      border: `2px solid ${neuixColors.outlineBorder}`,
    },
  };

  return (
    <button type={type} style={{ ...base, ...variants[variant], ...style }} {...props}>
      {children}
    </button>
  );
}
