import React from 'react';
import clsx from 'clsx';
import './EnvelopeCard.css';

export interface EnvelopeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Recipient name */
  to?: string;
  /** Sender name */
  from?: string;
  /** Subject line */
  subject?: string;
  /** Status of the email */
  status?: 'draft' | 'queued' | 'sent' | 'opened' | 'replied' | 'bounced';
  /** Timestamp */
  date?: string;
  /** Whether the envelope is "open" (expanded) */
  isOpen?: boolean;
  /** Click handler for the envelope */
  onToggle?: () => void;
  children?: React.ReactNode;
}

const statusLabels: Record<string, string> = {
  draft: 'Draft',
  queued: 'Queued',
  sent: 'Sent',
  opened: 'Opened',
  replied: 'Replied',
  bounced: 'Bounced',
};

export const EnvelopeCard = React.forwardRef<HTMLDivElement, EnvelopeCardProps>(
  (
    {
      to,
      from,
      subject,
      status = 'draft',
      date,
      isOpen = false,
      onToggle,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const cardClasses = clsx(
      'jl-envelope',
      `jl-envelope--${status}`,
      { 'jl-envelope--open': isOpen },
      className
    );

    return (
      <div ref={ref} className={cardClasses} {...props}>
        <div className="jl-envelope__flap" />
        <div className="jl-envelope__header" onClick={onToggle} role="button" tabIndex={0}>
          <div className="jl-envelope__addresses">
            {from && (
              <div className="jl-envelope__from">
                <span className="jl-envelope__label">From</span>
                <span className="jl-envelope__value">{from}</span>
              </div>
            )}
            {to && (
              <div className="jl-envelope__to">
                <span className="jl-envelope__label">To</span>
                <span className="jl-envelope__value">{to}</span>
              </div>
            )}
          </div>
          <div className="jl-envelope__meta">
            <span className={clsx('jl-envelope__status', `jl-envelope__status--${status}`)}>
              {statusLabels[status]}
            </span>
            {date && <span className="jl-envelope__date">{date}</span>}
          </div>
        </div>
        {subject && (
          <div className="jl-envelope__subject">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="jl-envelope__subject-icon">
              <rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.25" />
              <path d="M2 5L8 9L14 5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
            </svg>
            <span>{subject}</span>
          </div>
        )}
        {isOpen && children && (
          <div className="jl-envelope__body">{children}</div>
        )}
      </div>
    );
  }
);

EnvelopeCard.displayName = 'EnvelopeCard';
