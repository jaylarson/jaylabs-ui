import React from 'react';
import clsx from 'clsx';
import './Breadcrumbs.css';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

export interface BreadcrumbsProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  /** Separator between items */
  separator?: React.ReactNode;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
}

const defaultSeparator = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Breadcrumbs = React.forwardRef<HTMLElement, BreadcrumbsProps>(
  (
    {
      items,
      separator = defaultSeparator,
      size = 'md',
      className,
      ...props
    },
    ref
  ) => {
    const breadcrumbsClasses = clsx(
      'jl-breadcrumbs',
      `jl-breadcrumbs--${size}`,
      className
    );

    return (
      <nav ref={ref} className={breadcrumbsClasses} aria-label="Breadcrumb" {...props}>
        <ol className="jl-breadcrumbs__list">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li key={index} className="jl-breadcrumbs__item">
                {item.href && !isLast ? (
                  <a href={item.href} className="jl-breadcrumbs__link">
                    {item.icon && <span className="jl-breadcrumbs__icon">{item.icon}</span>}
                    {item.label}
                  </a>
                ) : (
                  <span
                    className={clsx('jl-breadcrumbs__text', {
                      'jl-breadcrumbs__text--current': isLast,
                    })}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item.icon && <span className="jl-breadcrumbs__icon">{item.icon}</span>}
                    {item.label}
                  </span>
                )}
                {!isLast && (
                  <span className="jl-breadcrumbs__separator" aria-hidden="true">
                    {separator}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }
);

Breadcrumbs.displayName = 'Breadcrumbs';
