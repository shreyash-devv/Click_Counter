import React from 'react';

/**
 * CounterDisplay component.
 * Features accessible ARIA live-region and clear numerical state indicators.
 */
function CounterDisplay({ count, isEven, isPositive, isNegative }) {
  const signLabel = isPositive ? 'Positive' : isNegative ? 'Negative' : 'Zero';
  const parityLabel = isEven ? 'Even' : 'Odd';

  return (
    <div className="counter-display-card">
      <div className="status-indicators" aria-label="Real-time value status">
        <span className={`status-tag ${signLabel.toLowerCase()}`}>{signLabel}</span>
        <span className="status-tag parity">{parityLabel}</span>
      </div>

      <div
        className="count-readout"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        aria-label={`Current count is ${count}`}
      >
        <span
          className={`count-value ${
            isPositive ? 'val-positive' : isNegative ? 'val-negative' : 'val-zero'
          }`}
        >
          {count}
        </span>
      </div>
    </div>
  );
}

export default React.memo(CounterDisplay);
