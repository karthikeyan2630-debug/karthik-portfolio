import type { ButtonHTMLAttributes } from 'react';

export type PopButtonVariant = 'gold' | 'emerald' | 'wood' | 'danger';
export type PopButtonSize = 'sm' | 'md' | 'lg';

export interface PopButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PopButtonVariant;
  size?: PopButtonSize;
  active?: boolean;
}

export function PopButton({
  variant = 'gold',
  size = 'md',
  active = false,
  className = '',
  children = 'Learn More',
  type = 'button',
  ...props
}: PopButtonProps) {
  const classes = [
    'pop-btn',
    `pop-btn--${variant}`,
    `pop-btn--${size}`,
    active ? 'is-active' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

export default PopButton;
