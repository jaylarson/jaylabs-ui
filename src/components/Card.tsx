import React from 'react';
import clsx from 'clsx';
import './Card.css';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Visual variant of the card
   */
  variant?: 'default' | 'elevated' | 'outlined' | 'gradient';
  
  /**
   * Padding size
   */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  
  /**
   * Whether the card is hoverable/clickable
   */
  hoverable?: boolean;
  
  /**
   * Whether the card is currently selected/active
   */
  isActive?: boolean;
  
  /**
   * Card content
   */
  children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      padding = 'md',
      hoverable = false,
      isActive = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const cardClasses = clsx(
      'jl-card',
      `jl-card--${variant}`,
      `jl-card--padding-${padding}`,
      {
        'jl-card--hoverable': hoverable,
        'jl-card--active': isActive,
      },
      className
    );

    return (
      <div ref={ref} className={cardClasses} {...props}>
        <div className="jl-card__content">{children}</div>
      </div>
    );
  }
);

Card.displayName = 'Card';

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Header content
   */
  children: React.ReactNode;
}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => {
    const headerClasses = clsx('jl-card__header', className);
    return (
      <div ref={ref} className={headerClasses} {...props}>
        {children}
      </div>
    );
  }
);

CardHeader.displayName = 'CardHeader';

export interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Body content
   */
  children: React.ReactNode;
}

export const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className, children, ...props }, ref) => {
    const bodyClasses = clsx('jl-card__body', className);
    return (
      <div ref={ref} className={bodyClasses} {...props}>
        {children}
      </div>
    );
  }
);

CardBody.displayName = 'CardBody';

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Footer content
   */
  children: React.ReactNode;
}

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, children, ...props }, ref) => {
    const footerClasses = clsx('jl-card__footer', className);
    return (
      <div ref={ref} className={footerClasses} {...props}>
        {children}
      </div>
    );
  }
);

CardFooter.displayName = 'CardFooter';