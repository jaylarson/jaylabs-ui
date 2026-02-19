import React from 'react';
import clsx from 'clsx';
import './Select.css';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /**
   * Label text for the select
   */
  label?: string;
  
  /**
   * Helper text displayed below the select
   */
  helperText?: string;
  
  /**
   * Error message to display
   */
  error?: string;
  
  /**
   * Whether the select is in an error state
   */
  isError?: boolean;
  
  /**
   * Whether the select is required
   */
  isRequired?: boolean;
  
  /**
   * Size of the select
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Icon to display before the select
   */
  leftIcon?: React.ReactNode;
  
  /**
   * Whether to take full width
   */
  fullWidth?: boolean;
  
  /**
   * Placeholder text
   */
  placeholder?: string;
  
  /**
   * Options for the select
   */
  options: SelectOption[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      helperText,
      error,
      isError = false,
      isRequired = false,
      size = 'md',
      leftIcon,
      fullWidth = false,
      placeholder,
      options,
      className,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = isError || !!error;

    const wrapperClasses = clsx('jl-select-wrapper', {
      'jl-select-wrapper--full-width': fullWidth,
    });

    const containerClasses = clsx(
      'jl-select-container',
      `jl-select-container--${size}`,
      {
        'jl-select-container--error': hasError,
        'jl-select-container--disabled': disabled,
        'jl-select-container--with-left-icon': leftIcon,
      }
    );

    const selectClasses = clsx('jl-select', className);

    return (
      <div className={wrapperClasses}>
        {label && (
          <label htmlFor={selectId} className="jl-select-label">
            {label}
            {isRequired && <span className="jl-select-required">*</span>}
          </label>
        )}
        
        <div className={containerClasses}>
          {leftIcon && (
            <span className="jl-select-icon jl-select-icon--left">
              {leftIcon}
            </span>
          )}
          
          <select
            ref={ref}
            id={selectId}
            className={selectClasses}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={
              error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined
            }
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
          
          <span className="jl-select-icon jl-select-icon--chevron">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        
        {error && (
          <span className="jl-select-error" id={`${selectId}-error`}>
            {error}
          </span>
        )}
        
        {!error && helperText && (
          <span className="jl-select-helper" id={`${selectId}-helper`}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';