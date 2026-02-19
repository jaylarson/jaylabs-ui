import React from 'react';
import clsx from 'clsx';
import './Navbar.css';

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  /** Brand/logo content for the left side */
  brand?: React.ReactNode;
  /** Whether the navbar is sticky */
  sticky?: boolean;
  /** Visual variant */
  variant?: 'default' | 'gradient' | 'transparent' | 'dark';
  /** Right-side actions (buttons, avatar, etc.) */
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

export interface NavbarItemProps extends React.HTMLAttributes<HTMLAnchorElement> {
  /** Whether this item is active */
  isActive?: boolean;
  /** Icon before the label */
  icon?: React.ReactNode;
  /** Link href */
  href?: string;
  children: React.ReactNode;
}

export const NavbarItem = React.forwardRef<HTMLAnchorElement, NavbarItemProps>(
  ({ isActive = false, icon, href = '#', className, children, ...props }, ref) => {
    const itemClasses = clsx(
      'jl-navbar__item',
      { 'jl-navbar__item--active': isActive },
      className
    );

    return (
      <a ref={ref} href={href} className={itemClasses} {...props}>
        {icon && <span className="jl-navbar__item-icon">{icon}</span>}
        <span className="jl-navbar__item-label">{children}</span>
      </a>
    );
  }
);

NavbarItem.displayName = 'NavbarItem';

export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  (
    {
      brand,
      sticky = false,
      variant = 'default',
      actions,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const navClasses = clsx(
      'jl-navbar',
      `jl-navbar--${variant}`,
      { 'jl-navbar--sticky': sticky },
      className
    );

    return (
      <nav ref={ref} className={navClasses} {...props}>
        <div className="jl-navbar__container">
          {brand && <div className="jl-navbar__brand">{brand}</div>}
          <div className="jl-navbar__nav">{children}</div>
          {actions && <div className="jl-navbar__actions">{actions}</div>}
        </div>
      </nav>
    );
  }
);

Navbar.displayName = 'Navbar';
