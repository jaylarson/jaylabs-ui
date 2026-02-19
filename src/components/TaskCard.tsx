import React from 'react';
import clsx from 'clsx';
import './TaskCard.css';

export interface TaskCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Task title */
  title: string;
  /** Task description */
  description?: string;
  /** Priority level */
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  /** XP reward for completing the task */
  xp?: number;
  /** Whether the task is completed */
  isComplete?: boolean;
  /** Due date string */
  dueDate?: string;
  /** Tags/categories */
  tags?: string[];
  /** Current streak count */
  streak?: number;
  /** Callback when task is toggled */
  onToggle?: () => void;
}

export const TaskCard = React.forwardRef<HTMLDivElement, TaskCardProps>(
  (
    {
      title,
      description,
      priority = 'medium',
      xp,
      isComplete = false,
      dueDate,
      tags,
      streak,
      onToggle,
      className,
      ...props
    },
    ref
  ) => {
    const cardClasses = clsx(
      'jl-task-card',
      `jl-task-card--${priority}`,
      { 'jl-task-card--complete': isComplete },
      className
    );

    return (
      <div ref={ref} className={cardClasses} {...props}>
        <div className="jl-task-card__checkbox" onClick={onToggle} role="checkbox" aria-checked={isComplete} tabIndex={0}>
          {isComplete && (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7L6 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>

        <div className="jl-task-card__content">
          <div className="jl-task-card__header">
            <span className="jl-task-card__title">{title}</span>
            {xp !== undefined && (
              <span className="jl-task-card__xp">+{xp} XP</span>
            )}
          </div>

          {description && (
            <p className="jl-task-card__description">{description}</p>
          )}

          <div className="jl-task-card__footer">
            <div className="jl-task-card__meta">
              {priority && (
                <span className={clsx('jl-task-card__priority', `jl-task-card__priority--${priority}`)}>
                  {priority}
                </span>
              )}
              {dueDate && (
                <span className="jl-task-card__due">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.25" />
                    <path d="M6 3.5V6L7.5 7.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
                  </svg>
                  {dueDate}
                </span>
              )}
              {tags && tags.map((tag) => (
                <span key={tag} className="jl-task-card__tag">{tag}</span>
              ))}
            </div>

            {streak !== undefined && streak > 0 && (
              <span className="jl-task-card__streak">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1L8.5 5H12.5L9.5 7.5L10.5 12L7 9.5L3.5 12L4.5 7.5L1.5 5H5.5L7 1Z" fill="currentColor" />
                </svg>
                {streak}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }
);

TaskCard.displayName = 'TaskCard';
