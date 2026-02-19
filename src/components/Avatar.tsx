import React from 'react';
import clsx from 'clsx';
import './Avatar.css';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'circle' | 'rounded';
  status?: 'online' | 'offline' | 'away' | 'busy';
}

const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
};

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt,
      name,
      size = 'md',
      variant = 'circle',
      status,
      className,
      ...props
    },
    ref
  ) => {
    const [imgError, setImgError] = React.useState(false);

    const avatarClasses = clsx(
      'jl-avatar',
      `jl-avatar--${size}`,
      `jl-avatar--${variant}`,
      className
    );

    const showImage = src && !imgError;
    const initials = name ? getInitials(name) : '?';

    return (
      <div ref={ref} className={avatarClasses} {...props}>
        {showImage ? (
          <img
            src={src}
            alt={alt || name || 'Avatar'}
            className="jl-avatar__image"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="jl-avatar__initials">{initials}</span>
        )}
        {status && (
          <span className={clsx('jl-avatar__status', `jl-avatar__status--${status}`)} />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';
