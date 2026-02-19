import React from 'react';
import clsx from 'clsx';
import './Radio.css';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /**
   * Label text for the radio button
   */
  label?: string;
  
  /**
   * Helper text displayed below the radio button
   */
  helperText?: string;
  
  /**
   * Error message to display
   */
  error?: string;
  
  /**
   * Whether the radio is in an error state
   */
  isError?: boolean;
  
  /**
   * Size of the radio button
   */
  size?: 'sm' | 'md' | 'lg';
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      label,
      helperText,
      error,
      isError = false,
      size = 'md',
      className,
      id,
      disabled,
      checked,
      ...props
    },
    ref
  ) => {
    const radioId = id || `radio-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = isError || !!error;

    const wrapperClasses = clsx('jl-radio-wrapper');

    const containerClasses = clsx(
      'jl-radio-container',
      `jl-radio-container--${size}`,
      {
        'jl-radio-container--error': hasError,
        'jl-radio-container--disabled': disabled,
        'jl-radio-container--checked': checked,
      }
    );

    const radioClasses = clsx('jl-radio', className);

    return (
      <div className={wrapperClasses}>
        <label htmlFor={radioId} className="jl-radio-label-wrapper">
          <div className={containerClasses}>
            <input
              ref={ref}
              type="radio"
              id={radioId}
              className={radioClasses}
              disabled={disabled}
              checked={checked}
              aria-invalid={hasError}
              aria-describedby={
                error ? `${radioId}-error` : helperText ? `${radioId}-helper` : undefined
              }
              {...props}
            />
            <span className="jl-radio-dot"></span>
          </div>
          {label && <span className="jl-radio-label">{label}</span>}
        </label>
        
        {error && (
          <span className="jl-radio-error" id={`${radioId}-error`}>
            {error}
          </span>
        )}
        
        {!error && helperText && (
          <span className="jl-radio-helper" id={`${radioId}-helper`}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Radio.displayName = 'Radio';

export interface RadioGroupProps {
  /**
   * Label for the radio group
   */
  label?: string;
  
  /**
   * Helper text for the group
   */
  helperText?: string;
  
  /**
   * Error message for the group
   */
  error?: string;
  
  /**
   * Whether the group is in an error state
   */
  isError?: boolean;
  
  /**
   * Whether the group is required
   */
  isRequired?: boolean;
  
  /**
   * Radio buttons
   */
  children: React.ReactNode;
  
  /**
   * Layout direction
   */
  direction?: 'horizontal' | 'vertical';
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  helperText,
  error,
  isError = false,
  isRequired = false,
  children,
  direction = 'vertical',
}) => {
  const groupId = `radio-group-${Math.random().toString(36).substr(2, 9)}`;
  const hasError = isError || !!error;

  const groupClasses = clsx(
    'jl-radio-group',
    `jl-radio-group--${direction}`
  );

  return (
    <div className="jl-radio-group-wrapper">
      {label && (
        <div className="jl-radio-group-label">
          {label}
          {isRequired && <span className="jl-radio-group-required">*</span>}
        </div>
      )}
      
      <div className={groupClasses} role="radiogroup" aria-labelledby={label ? groupId : undefined}>
        {children}
      </div>
      
      {error && (
        <span className="jl-radio-group-error" id={`${groupId}-error`}>
          {error}
        </span>
      )}
      
      {!error && helperText && (
        <span className="jl-radio-group-helper" id={`${groupId}-helper`}>
          {helperText}
        </span>
      )}
    </div>
  );
};

RadioGroup.displayName = 'RadioGroup';