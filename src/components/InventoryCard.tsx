import React from 'react';
import clsx from 'clsx';
import './InventoryCard.css';

export interface InventoryCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Item name */
  name: string;
  /** Item category */
  category?: string;
  /** Item location */
  location?: string;
  /** Quantity on hand */
  quantity?: number;
  /** Item image URL */
  image?: string;
  /** Condition */
  condition?: 'new' | 'good' | 'fair' | 'poor';
  /** Tags for the item */
  tags?: string[];
  /** Whether the item is favorited */
  isFavorite?: boolean;
  /** Callback when favorite is toggled */
  onFavoriteToggle?: () => void;
}

export const InventoryCard = React.forwardRef<HTMLDivElement, InventoryCardProps>(
  (
    {
      name,
      category,
      location,
      quantity,
      image,
      condition,
      tags,
      isFavorite = false,
      onFavoriteToggle,
      className,
      ...props
    },
    ref
  ) => {
    const cardClasses = clsx('jl-inventory-card', className);

    return (
      <div ref={ref} className={cardClasses} {...props}>
        {image && (
          <div className="jl-inventory-card__image">
            <img src={image} alt={name} />
          </div>
        )}

        <div className="jl-inventory-card__content">
          <div className="jl-inventory-card__header">
            <div>
              {category && <span className="jl-inventory-card__category">{category}</span>}
              <h3 className="jl-inventory-card__name">{name}</h3>
            </div>
            {onFavoriteToggle && (
              <button
                type="button"
                className={clsx('jl-inventory-card__favorite', { 'jl-inventory-card__favorite--active': isFavorite })}
                onClick={onFavoriteToggle}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill={isFavorite ? 'currentColor' : 'none'}>
                  <path d="M9 3C7.5 1 4 1 2.5 3.5S3 8.5 9 14C15 8.5 16 6 14.5 3.5S10.5 1 9 3Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
                </svg>
              </button>
            )}
          </div>

          <div className="jl-inventory-card__details">
            {location && (
              <div className="jl-inventory-card__detail">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1C4.5 1 2.5 3 2.5 5.5C2.5 9 7 13 7 13S11.5 9 11.5 5.5C11.5 3 9.5 1 7 1Z" stroke="currentColor" strokeWidth="1.25" />
                  <circle cx="7" cy="5.5" r="1.5" stroke="currentColor" strokeWidth="1.25" />
                </svg>
                <span>{location}</span>
              </div>
            )}
            {quantity !== undefined && (
              <div className="jl-inventory-card__detail">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="2" y="4" width="10" height="8" rx="1" stroke="currentColor" strokeWidth="1.25" />
                  <path d="M5 4V3C5 2 6 1 7 1S9 2 9 3V4" stroke="currentColor" strokeWidth="1.25" />
                </svg>
                <span>Qty: {quantity}</span>
              </div>
            )}
          </div>

          <div className="jl-inventory-card__footer">
            {condition && (
              <span className={clsx('jl-inventory-card__condition', `jl-inventory-card__condition--${condition}`)}>
                {condition}
              </span>
            )}
            {tags && tags.map((tag) => (
              <span key={tag} className="jl-inventory-card__tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    );
  }
);

InventoryCard.displayName = 'InventoryCard';
