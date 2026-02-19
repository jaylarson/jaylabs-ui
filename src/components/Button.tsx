import React from 'react';
import clsx from 'clsx';
import './Button.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual variant of the button
   */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  
  /**
   * Size of the button
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Whether the button should take full width
   */
  fullWidth?: boolean;
  
  /**
   * Whether the button is in a loading state
   */
  loading?: boolean;
  
  /**
   * Icon to display before the text
   */
  leftIcon?: React.ReactNode;
  
  /**
   * Icon to display after the text
   */
  rightIcon?: React.ReactNode;
  
  /**
   * Button content
   */
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const buttonClasses = clsx(
      'jl-button',
      `jl-button--${variant}`,
      `jl-button--${size}`,
      {
        'jl-button--full-width': fullWidth,
        'jl-button--loading': loading,
      },
      className
    );

    return (
      <button
        ref={ref}
        className={buttonClasses}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <span className="jl-button__spinner" aria-hidden="true">
            <svg className="jl-button__spinner-icon" viewBox="0 0 24 24">
              <circle
                className="jl-button__spinner-circle"
                cx="12"
                cy="12"
                r="10"
                fill="none"
                strokeWidth="3"
              />
            </svg>
          </span>
        )}
        
        {!loading && leftIcon && (
          <span className="jl-button__icon jl-button__icon--left">
            {leftIcon}
          </span>
        )}
        
        <span className="jl-button__content">{children}</span>
        
        {!loading && rightIcon && (
          <span className="jl-button__icon jl-button__icon--right">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';