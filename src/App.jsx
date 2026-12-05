import React, { useReducer, useEffect, useState, useCallback } from 'react';
import { Sun, Moon, Volume2, VolumeX } from 'lucide-react';
import { counterReducer, INITIAL_STATE, ACTION_TYPES } from './reducer/counterReducer';
import { soundEffects } from './utils/audioFeedback';
import CounterDisplay from './components/CounterDisplay';
import CounterControls from './components/CounterControls';
import RealTimeTracker from './components/RealTimeTracker';
import './App.css';

const STORAGE_KEY = 'click_counter_app_state_v3';
const THEME_KEY = 'click_counter_theme_v3';

function loadInitialState() {
  if (typeof window === 'undefined') return INITIAL_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw);

    return {
      count: typeof parsed.count === 'number' ? parsed.count : INITIAL_STATE.count,
      step: typeof parsed.step === 'number' && parsed.step > 0 ? parsed.step : INITIAL_STATE.step,
      totalClicks: typeof parsed.totalClicks === 'number' ? parsed.totalClicks : INITIAL_STATE.totalClicks,
      highestCount: typeof parsed.highestCount === 'number' ? parsed.highestCount : (typeof parsed.count === 'number' ? parsed.count : 0),
      lowestCount: typeof parsed.lowestCount === 'number' ? parsed.lowestCount : (typeof parsed.count === 'number' ? parsed.count : 0),
      increments: typeof parsed.increments === 'number' ? parsed.increments : INITIAL_STATE.increments,
      decrements: typeof parsed.decrements === 'number' ? parsed.decrements : INITIAL_STATE.decrements
    };
  } catch {
    return INITIAL_STATE;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(counterReducer, undefined, loadInitialState);

  // Audio mute state
  const [isMuted, setIsMuted] = useState(false);

  // Theme state
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    } catch {}
    return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark';
  });

  // Sync state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  // Sync theme
  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
      document.documentElement.setAttribute('data-theme', theme);
    } catch {}
  }, [theme]);

  // Action dispatches with audio feedback
  const handleIncrement = useCallback(() => {
    dispatch({ type: ACTION_TYPES.INCREMENT });
    soundEffects.playIncrement();
  }, []);

  const handleDecrement = useCallback(() => {
    dispatch({ type: ACTION_TYPES.DECREMENT });
    soundEffects.playDecrement();
  }, []);

  const handleReset = useCallback(() => {
    dispatch({ type: ACTION_TYPES.RESET });
    soundEffects.playReset();
  }, []);

  const handleStepChange = useCallback((newStep) => {
    dispatch({ type: ACTION_TYPES.SET_STEP, payload: newStep });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleSound = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      soundEffects.setMuted(next);
      return next;
    });
  }, []);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      const targetTag = e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select') return;

      if (e.code === 'Space' || e.key === 'ArrowUp') {
        e.preventDefault();
        handleIncrement();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        handleDecrement();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleReset();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleSound();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleIncrement, handleDecrement, handleReset, toggleSound]);

  // Inline primitive calculations (no redundant useMemo allocations)
  const isEven = state.count % 2 === 0;
  const isPositive = state.count > 0;
  const isNegative = state.count < 0;

  return (
    <main className="app-container">
      <div className="counter-card">
        {/* Header */}
        <header className="card-top-bar">
          <div className="title-area">
            <h1>Click Counter</h1>
          </div>

          <div className="utility-bar">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleSound}
              aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
              title={isMuted ? 'Unmute (press M)' : 'Mute (press M)'}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        {/* Counter Readout with ARIA live region */}
        <CounterDisplay
          count={state.count}
          isEven={isEven}
          isPositive={isPositive}
          isNegative={isNegative}
        />

        {/* Interactive Controls */}
        <CounterControls
          step={state.step}
          onStepChange={handleStepChange}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onReset={handleReset}
        />

        {/* Real-time Session Tracking */}
        <RealTimeTracker
          totalClicks={state.totalClicks}
          highestCount={state.highestCount}
          lowestCount={state.lowestCount}
          increments={state.increments}
          decrements={state.decrements}
        />

        {/* Keyboard Shortcut Hints */}
        <footer className="card-footer">
          <p className="shortcut-hints">
            <kbd>Space</kbd> / <kbd>↑</kbd> Inc &bull; <kbd>↓</kbd> Dec &bull; <kbd>R</kbd> Reset &bull; <kbd>M</kbd> Mute
          </p>
        </footer>
      </div>
    </main>
  );
}
