import React from 'react';

/**
 * RealTimeTracker component.
 * Displays real-time session tracking metrics.
 */
function RealTimeTracker({ totalClicks, highestCount, lowestCount, increments, decrements }) {
  return (
    <section className="tracker-panel" aria-label="Real-time session tracking">
      <div className="tracker-header">
        <h3>Real-Time Session Tracking</h3>
      </div>

      <div className="tracker-grid">
        <div className="stat-card">
          <span className="stat-caption">Total Clicks</span>
          <span className="stat-number">{totalClicks}</span>
        </div>

        <div className="stat-card">
          <span className="stat-caption">Session Peak</span>
          <span className="stat-number peak">{highestCount}</span>
        </div>

        <div className="stat-card">
          <span className="stat-caption">Session Low</span>
          <span className="stat-number low">{lowestCount}</span>
        </div>

        <div className="stat-card">
          <span className="stat-caption">Ratio (+ / -)</span>
          <span className="stat-number ratio">
            {increments} <span className="stat-sep">/</span> {decrements}
          </span>
        </div>
      </div>
    </section>
  );
}

export default React.memo(RealTimeTracker);
