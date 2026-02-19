import React from 'react';
import clsx from 'clsx';
import './Sidebar.css';

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  /** Whether the sidebar is collapsed to icon-only mode */
  collapsed?: boolean;
  /** Visual variant */
  variant?: 'default' | 'dark' | 'gradient';
  /** Width when expanded (CSS value) */
  width?: string;
  /** Header content (logo, brand) */
  header?: React.ReactNode;
  /** Footer content (user info, settings) */
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

export interface SidebarItemProps extends React.HTMLAttributes<HTMLAnchorElement> {
  icon?: React.ReactNode;
  isActive?: boolean;
  badge?: string | number;
  href?: string;
  children: React.ReactNode;
}

export interface SidebarSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  children: React.ReactNode;
}

export const SidebarSection = React.forwardRef<HTMLDivElement, SidebarSectionProps>(
  ({ title, className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={clsx('jl-sidebar__section', className)} {...props}>
        {title && <div className="jl-sidebar__section-title">{title}</div>}
        <div className="jl-sidebar__section-items">{children}</div>
      </div>
    );
  }
);

SidebarSection.displayName = 'SidebarSection';

export const SidebarItem = React.forwardRef<HTMLAnchorElement, SidebarItemProps>(
  ({ icon, isActive = false, badge, href = '#', className, children, ...props }, ref) => {
    const itemClasses = clsx(
      'jl-sidebar__item',
      { 'jl-sidebar__item--active': isActive },
      className
    );

    return (
      <a ref={ref} href={href} className={itemClasses} {...props}>
        {icon && <span className="jl-sidebar__item-icon">{icon}</span>}
        <span className="jl-sidebar__item-label">{children}</span>
        {badge !== undefined && (
          <span className="jl-sidebar__item-badge">{badge}</span>
        )}
      </a>
    );
  }
);

SidebarItem.displayName = 'SidebarItem';

export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  (
    {
      collapsed = false,
      variant = 'default',
      width = '260px',
      header,
      footer,
      className,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const sidebarClasses = clsx(
      'jl-sidebar',
      `jl-sidebar--${variant}`,
      { 'jl-sidebar--collapsed': collapsed },
      className
    );

    const sidebarStyle = {
      ...style,
      '--sidebar-width': width,
    } as React.CSSProperties;

    return (
      <aside ref={ref} className={sidebarClasses} style={sidebarStyle} {...props}>
        {header && <div className="jl-sidebar__header">{header}</div>}
        <div className="jl-sidebar__content">{children}</div>
        {footer && <div className="jl-sidebar__footer">{footer}</div>}
      </aside>
    );
  }
);

Sidebar.displayName = 'Sidebar';
