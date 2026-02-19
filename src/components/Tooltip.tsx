import React, { useState, useRef, useCallback } from 'react';
import clsx from 'clsx';
import './Tooltip.css';

export interface TooltipProps {
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  children: React.ReactElement;
  className?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = 'top',
  delay = 200,
  children,
  className,
}) => {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const show = useCallback(() => {
    timeoutRef.current = setTimeout(() => setVisible(true), delay);
  }, [delay]);

  const hide = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setVisible(false);
  }, []);

  const tooltipClasses = clsx(
    'jl-tooltip',
    `jl-tooltip--${position}`,
    {
      'jl-tooltip--visible': visible,
    },
    className
  );

  return (
    <div
      className="jl-tooltip-wrapper"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      <div className={tooltipClasses} role="tooltip">
        {content}
        <span className="jl-tooltip__arrow" />
      </div>
    </div>
  );
};

Tooltip.displayName = 'Tooltip';
