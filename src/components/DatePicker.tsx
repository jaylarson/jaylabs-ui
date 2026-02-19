import React, { useState, useRef, useCallback, useEffect } from 'react';
import clsx from 'clsx';
import './DatePicker.css';

export interface DatePickerProps {
  /** Current selected date */
  value?: Date | null;
  /** Callback when date is selected */
  onChange?: (date: Date | null) => void;
  /** Label text */
  label?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Error message */
  error?: string;
  /** Helper text */
  helperText?: string;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Full width */
  fullWidth?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
  className?: string;
}

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const formatDate = (date: Date) => {
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const d = date.getDate().toString().padStart(2, '0');
  return `${m}/${d}/${date.getFullYear()}`;
};

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  label,
  placeholder = 'MM/DD/YYYY',
  error,
  helperText,
  minDate,
  maxDate,
  size = 'md',
  fullWidth = false,
  disabled = false,
  required = false,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => value || new Date());
  const wrapperRef = useRef<HTMLDivElement>(null);

  const today = new Date();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getDaysInMonth = useCallback((year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  }, []);

  const getFirstDayOfMonth = useCallback((year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  }, []);

  const isDateDisabled = useCallback(
    (date: Date) => {
      if (minDate && date < new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate())) return true;
      if (maxDate && date > new Date(maxDate.getFullYear(), maxDate.getMonth(), maxDate.getDate())) return true;
      return false;
    },
    [minDate, maxDate]
  );

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const handleSelectDate = (day: number) => {
    const selected = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    if (!isDateDisabled(selected)) {
      onChange?.(selected);
      setIsOpen(false);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange?.(null);
  };

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const wrapperClasses = clsx(
    'jl-datepicker',
    `jl-datepicker--${size}`,
    {
      'jl-datepicker--full-width': fullWidth,
      'jl-datepicker--error': error,
      'jl-datepicker--disabled': disabled,
      'jl-datepicker--open': isOpen,
    },
    className
  );

  return (
    <div ref={wrapperRef} className={wrapperClasses}>
      {label && (
        <label className="jl-datepicker__label">
          {label}
          {required && <span className="jl-datepicker__required">*</span>}
        </label>
      )}

      <div className="jl-datepicker__input-wrapper" onClick={() => !disabled && setIsOpen(!isOpen)}>
        <svg className="jl-datepicker__calendar-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
          <rect x="2" y="3" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.25" />
          <path d="M2 7H16" stroke="currentColor" strokeWidth="1.25" />
          <path d="M6 1V4M12 1V4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          className="jl-datepicker__input"
          value={value ? formatDate(value) : ''}
          placeholder={placeholder}
          readOnly
          disabled={disabled}
          aria-required={required}
        />
        {value && !disabled && (
          <button type="button" className="jl-datepicker__clear" onClick={handleClear} aria-label="Clear date">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      {isOpen && (
        <div className="jl-datepicker__dropdown">
          <div className="jl-datepicker__nav">
            <button type="button" className="jl-datepicker__nav-btn" onClick={handlePrevMonth} aria-label="Previous month">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 4L6 8L10 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="jl-datepicker__month-year">
              {MONTHS[month]} {year}
            </span>
            <button type="button" className="jl-datepicker__nav-btn" onClick={handleNextMonth} aria-label="Next month">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="jl-datepicker__grid">
            {DAYS.map((day) => (
              <div key={day} className="jl-datepicker__day-header">{day}</div>
            ))}

            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="jl-datepicker__day jl-datepicker__day--empty" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const date = new Date(year, month, day);
              const isSelected = value ? isSameDay(date, value) : false;
              const isToday = isSameDay(date, today);
              const isDisabled = isDateDisabled(date);

              return (
                <button
                  key={day}
                  type="button"
                  className={clsx('jl-datepicker__day', {
                    'jl-datepicker__day--selected': isSelected,
                    'jl-datepicker__day--today': isToday,
                    'jl-datepicker__day--disabled': isDisabled,
                  })}
                  onClick={() => handleSelectDate(day)}
                  disabled={isDisabled}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="jl-datepicker__footer">
            <button
              type="button"
              className="jl-datepicker__today-btn"
              onClick={() => {
                setViewDate(new Date());
                handleSelectDate(today.getDate());
              }}
            >
              Today
            </button>
          </div>
        </div>
      )}

      {error && <span className="jl-datepicker__error">{error}</span>}
      {!error && helperText && <span className="jl-datepicker__helper">{helperText}</span>}
    </div>
  );
};

DatePicker.displayName = 'DatePicker';
