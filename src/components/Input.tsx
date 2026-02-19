import React from 'react';
import clsx from 'clsx';
import './Input.css';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  isError?: boolean;
  isRequired?: boolean;
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      isError = false,
      isRequired = false,
      size = 'md',
      leftIcon,
      rightIcon,
      fullWidth = false,
      className,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = isError || !!error;

    const wrapperClasses = clsx('jl-input-wrapper', {
      'jl-input-wrapper--full-width': fullWidth,
    });

    const containerClasses = clsx(
      'jl-input-container',
      `jl-input-container--${size}`,
      {
        'jl-input-container--error': hasError,
        'jl-input-container--disabled': disabled,
        'jl-input-container--with-left-icon': leftIcon,
        'jl-input-container--with-right-icon': rightIcon,
      }
    );

    const inputClasses = clsx('jl-input', className);

    return (
      <div className={wrapperClasses}>
        {label && (
          <label htmlFor={inputId} className="jl-input-label">
            {label}
            {isRequired && <span className="jl-input-required">*</span>}
          </label>
        )}
        
        <div className={containerClasses}>
          {leftIcon && (
            <span className="jl-input-icon jl-input-icon--left">
              {leftIcon}
            </span>
          )}
          
          <input
            ref={ref}
            id={inputId}
            className={inputClasses}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={
              error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
            }
            {...props}
          />
          
          {rightIcon && (
            <span className="jl-input-icon jl-input-icon--right">
              {rightIcon}
            </span>
          )}
        </div>
        
        {error && (
          <span className="jl-input-error" id={`${inputId}-error`}>
            {error}
          </span>
        )}
        
        {!error && helperText && (
          <span className="jl-input-helper" id={`${inputId}-helper`}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';