import React from 'react';
import clsx from 'clsx';
import './Badge.css';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  children?: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = 'default',
      size = 'md',
      dot = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const badgeClasses = clsx(
      'jl-badge',
      `jl-badge--${variant}`,
      `jl-badge--${size}`,
      {
        'jl-badge--dot': dot,
      },
      className
    );

    return (
      <span ref={ref} className={badgeClasses} {...props}>
        {dot && <span className="jl-badge__dot" />}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
