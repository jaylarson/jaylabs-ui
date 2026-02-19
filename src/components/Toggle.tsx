import React from 'react';
import clsx from 'clsx';
import './Toggle.css';

export interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  helperText?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(
  (
    {
      label,
      helperText,
      size = 'md',
      className,
      id,
      disabled,
      checked,
      ...props
    },
    ref
  ) => {
    const toggleId = id || `toggle-${Math.random().toString(36).substr(2, 9)}`;

    const wrapperClasses = clsx('jl-toggle-wrapper', {
      'jl-toggle-wrapper--disabled': disabled,
    });

    const trackClasses = clsx(
      'jl-toggle-track',
      `jl-toggle-track--${size}`,
      {
        'jl-toggle-track--checked': checked,
      }
    );

    return (
      <div className={wrapperClasses}>
        <label htmlFor={toggleId} className="jl-toggle-label-wrapper">
          <div className={trackClasses}>
            <input
              ref={ref}
              type="checkbox"
              id={toggleId}
              className={clsx('jl-toggle-input', className)}
              disabled={disabled}
              checked={checked}
              role="switch"
              aria-checked={checked}
              {...props}
            />
            <span className="jl-toggle-thumb" />
          </div>
          {label && <span className="jl-toggle-label">{label}</span>}
        </label>
        {helperText && (
          <span className="jl-toggle-helper">{helperText}</span>
        )}
      </div>
    );
  }
);

Toggle.displayName = 'Toggle';
