import React from 'react';
import clsx from 'clsx';
import './Checkbox.css';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /**
   * Label text for the checkbox
   */
  label?: string;
  
  /**
   * Helper text displayed below the checkbox
   */
  helperText?: string;
  
  /**
   * Error message to display
   */
  error?: string;
  
  /**
   * Whether the checkbox is in an error state
   */
  isError?: boolean;
  
  /**
   * Size of the checkbox
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Whether the checkbox is indeterminate (partial selection)
   */
  indeterminate?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      helperText,
      error,
      isError = false,
      size = 'md',
      indeterminate = false,
      className,
      id,
      disabled,
      checked,
      ...props
    },
    ref
  ) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = isError || !!error;
    
    const inputRef = React.useRef<HTMLInputElement>(null);
    
    React.useImperativeHandle(ref, () => inputRef.current!);
    
    React.useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const wrapperClasses = clsx('jl-checkbox-wrapper');

    const containerClasses = clsx(
      'jl-checkbox-container',
      `jl-checkbox-container--${size}`,
      {
        'jl-checkbox-container--error': hasError,
        'jl-checkbox-container--disabled': disabled,
        'jl-checkbox-container--checked': checked,
        'jl-checkbox-container--indeterminate': indeterminate,
      }
    );

    const checkboxClasses = clsx('jl-checkbox', className);

    return (
      <div className={wrapperClasses}>
        <label htmlFor={checkboxId} className="jl-checkbox-label-wrapper">
          <div className={containerClasses}>
            <input
              ref={inputRef}
              type="checkbox"
              id={checkboxId}
              className={checkboxClasses}
              disabled={disabled}
              checked={checked}
              aria-invalid={hasError}
              aria-describedby={
                error ? `${checkboxId}-error` : helperText ? `${checkboxId}-helper` : undefined
              }
              {...props}
            />
            <span className="jl-checkbox-icon">
              {indeterminate ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 8H12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 8L6.5 11.5L13 4.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
          </div>
          {label && <span className="jl-checkbox-label">{label}</span>}
        </label>
        
        {error && (
          <span className="jl-checkbox-error" id={`${checkboxId}-error`}>
            {error}
          </span>
        )}
        
        {!error && helperText && (
          <span className="jl-checkbox-helper" id={`${checkboxId}-helper`}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';