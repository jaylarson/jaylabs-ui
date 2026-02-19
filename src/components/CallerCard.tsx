import React from 'react';
import clsx from 'clsx';
import './CallerCard.css';

export interface CallerCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Phone number */
  phoneNumber: string;
  /** Caller name (if known) */
  callerName?: string;
  /** Caller type */
  callerType?: 'person' | 'business' | 'spam' | 'unknown' | 'scam';
  /** Carrier name */
  carrier?: string;
  /** Location (city, state) */
  location?: string;
  /** Risk score 0-100 */
  riskScore?: number;
  /** Number of reports */
  reportCount?: number;
  /** Line type */
  lineType?: 'mobile' | 'landline' | 'voip' | 'toll-free';
}

const riskLevel = (score: number) => {
  if (score <= 25) return 'low';
  if (score <= 50) return 'medium';
  if (score <= 75) return 'high';
  return 'critical';
};

const callerTypeLabels: Record<string, string> = {
  person: 'Person',
  business: 'Business',
  spam: 'Spam',
  unknown: 'Unknown',
  scam: 'Scam',
};

export const CallerCard = React.forwardRef<HTMLDivElement, CallerCardProps>(
  (
    {
      phoneNumber,
      callerName,
      callerType = 'unknown',
      carrier,
      location,
      riskScore,
      reportCount,
      lineType,
      className,
      ...props
    },
    ref
  ) => {
    const cardClasses = clsx(
      'jl-caller-card',
      `jl-caller-card--${callerType}`,
      className
    );

    const risk = riskScore !== undefined ? riskLevel(riskScore) : undefined;

    return (
      <div ref={ref} className={cardClasses} {...props}>
        <div className="jl-caller-card__icon-area">
          <div className={clsx('jl-caller-card__icon', `jl-caller-card__icon--${callerType}`)}>
            {callerType === 'person' && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
                <path d="M4 20C4 16.5 7.5 14 12 14S20 16.5 20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
            {callerType === 'business' && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="6" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M9 6V4.5C9 3.67 9.67 3 10.5 3H13.5C14.33 3 15 3.67 15 4.5V6" stroke="currentColor" strokeWidth="1.5" />
                <path d="M4 11H20" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            )}
            {(callerType === 'spam' || callerType === 'scam') && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 3L21 19H3L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M12 10V14M12 16V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
            {callerType === 'unknown' && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                <path d="M9.5 9.5C9.5 8 10.5 7 12 7S14.5 8 14.5 9.5C14.5 11.5 12 11.5 12 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="12" cy="16.5" r="0.75" fill="currentColor" />
              </svg>
            )}
          </div>
        </div>

        <div className="jl-caller-card__content">
          <div className="jl-caller-card__header">
            <span className="jl-caller-card__number">{phoneNumber}</span>
            <span className={clsx('jl-caller-card__type', `jl-caller-card__type--${callerType}`)}>
              {callerTypeLabels[callerType]}
            </span>
          </div>

          {callerName && <div className="jl-caller-card__name">{callerName}</div>}

          <div className="jl-caller-card__details">
            {location && (
              <span className="jl-caller-card__detail">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 1C4 1 2 3 2 5C2 8 6 11 6 11S10 8 10 5C10 3 8 1 6 1Z" stroke="currentColor" strokeWidth="1" />
                </svg>
                {location}
              </span>
            )}
            {carrier && (
              <span className="jl-caller-card__detail">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <rect x="1" y="6" width="2" height="5" rx="0.5" stroke="currentColor" strokeWidth="1" />
                  <rect x="5" y="3" width="2" height="8" rx="0.5" stroke="currentColor" strokeWidth="1" />
                  <rect x="9" y="1" width="2" height="10" rx="0.5" stroke="currentColor" strokeWidth="1" />
                </svg>
                {carrier}
              </span>
            )}
            {lineType && (
              <span className="jl-caller-card__detail">{lineType}</span>
            )}
          </div>

          {(riskScore !== undefined || reportCount !== undefined) && (
            <div className="jl-caller-card__risk-row">
              {riskScore !== undefined && risk && (
                <div className="jl-caller-card__risk">
                  <div className="jl-caller-card__risk-bar">
                    <div
                      className={clsx('jl-caller-card__risk-fill', `jl-caller-card__risk-fill--${risk}`)}
                      style={{ width: `${riskScore}%` }}
                    />
                  </div>
                  <span className={clsx('jl-caller-card__risk-label', `jl-caller-card__risk-label--${risk}`)}>
                    Risk: {riskScore}%
                  </span>
                </div>
              )}
              {reportCount !== undefined && reportCount > 0 && (
                <span className="jl-caller-card__reports">
                  {reportCount} report{reportCount !== 1 ? 's' : ''}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }
);

CallerCard.displayName = 'CallerCard';
