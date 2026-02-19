import React from 'react';
import clsx from 'clsx';
import './Textarea.css';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * Label text for the textarea
   */
  label?: string;
  
  /**
   * Helper text displayed below the textarea
   */
  helperText?: string;
  
  /**
   * Error message to display
   */
  error?: string;
  
  /**
   * Whether the textarea is in an error state
   */
  isError?: boolean;
  
  /**
   * Whether the textarea is required
   */
  isRequired?: boolean;
  
  /**
   * Size of the textarea
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Whether to take full width
   */
  fullWidth?: boolean;
  
  /**
   * Whether to allow resize
   */
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      error,
      isError = false,
      isRequired = false,
      size = 'md',
      fullWidth = false,
      resize = 'vertical',
      className,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = isError || !!error;

    const wrapperClasses = clsx('jl-textarea-wrapper', {
      'jl-textarea-wrapper--full-width': fullWidth,
    });

    const containerClasses = clsx(
      'jl-textarea-container',
      `jl-textarea-container--${size}`,
      {
        'jl-textarea-container--error': hasError,
        'jl-textarea-container--disabled': disabled,
      }
    );

    const textareaClasses = clsx(
      'jl-textarea',
      `jl-textarea--resize-${resize}`,
      className
    );

    return (
      <div className={wrapperClasses}>
        {label && (
          <label htmlFor={textareaId} className="jl-textarea-label">
            {label}
            {isRequired && <span className="jl-textarea-required">*</span>}
          </label>
        )}
        
        <div className={containerClasses}>
          <textarea
            ref={ref}
            id={textareaId}
            className={textareaClasses}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={
              error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined
            }
            {...props}
          />
        </div>
        
        {error && (
          <span className="jl-textarea-error" id={`${textareaId}-error`}>
            {error}
          </span>
        )}
        
        {!error && helperText && (
          <span className="jl-textarea-helper" id={`${textareaId}-helper`}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';