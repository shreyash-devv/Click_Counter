import React from 'react';
import { Plus, Minus, RotateCcw } from 'lucide-react';

const STEP_PRESETS = [1, 5, 10];

/**
 * CounterControls component.
 * Handles primary interaction buttons and step configuration.
 */
function CounterControls({ step, onStepChange, onIncrement, onDecrement, onReset }) {
  return (
    <div className="controls-container">
      {/* Step Selector */}
      <div className="step-bar" role="group" aria-label="Step configuration">
        <span className="step-title">Step Size:</span>
        <div className="step-options">
          {STEP_PRESETS.map((s) => (
            <button
              key={s}
              type="button"
              className={`step-btn ${step === s ? 'active' : ''}`}
              onClick={() => onStepChange(s)}
              aria-pressed={step === s}
              aria-label={`Set step to ${s}`}
            >
              ±{s}
            </button>
          ))}
        </div>
      </div>

      {/* Main Action Buttons */}
      <div className="action-buttons-row">
        <button
          type="button"
          onClick={onDecrement}
          className="btn-action btn-dec"
          aria-label={`Decrement count by ${step}`}
          title={`Decrease by ${step} (or press Down Arrow)`}
        >
          <Minus size={22} strokeWidth={2.5} aria-hidden="true" />
          <span className="btn-text">-{step}</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="btn-action btn-rst"
          aria-label="Reset count to zero"
          title="Reset to 0 (or press R)"
        >
          <RotateCcw size={18} strokeWidth={2.2} aria-hidden="true" />
          <span className="btn-text">Reset</span>
        </button>

        <button
          type="button"
          onClick={onIncrement}
          className="btn-action btn-inc"
          aria-label={`Increment count by ${step}`}
          title={`Increase by ${step} (or press Space or Up Arrow)`}
        >
          <Plus size={22} strokeWidth={2.5} aria-hidden="true" />
          <span className="btn-text">+{step}</span>
        </button>
      </div>
    </div>
  );
}

export default React.memo(CounterControls);
