# Click Counter — Optimized React Application

A clean, responsive, and performance-optimized **Click Counter** built with **React 18**, **JavaScript (ES6+)**, **HTML5**, and modern **CSS3**.

Engineered with clean architectural principles, strict memory management, full ARIA accessibility, and zero superfluous dependencies.

---

## ⚡ Architectural & Performance Optimizations

1. **Deterministic Reducer State (`counterReducer.js`)**:
   - Replaced fragmented state setters with a pure `useReducer` architecture.
   - All state transitions (`INCREMENT`, `DECREMENT`, `RESET`, `SET_STEP`, `SET_COUNT`) are deterministic and pure with zero side effects.
   - Eliminates stale closures, cascading re-renders, and React StrictMode double-invocation bugs.

2. **Accurate LocalStorage Persistence**:
   - Atomically serializes and hydrates the entire counter state (`count`, `step`, session statistics).

3. **Zero Cargo-Cult Hooks**:
   - Removed pointless `useMemo` calls for trivial boolean arithmetic (`count % 2 === 0`, `count > 0`).
   - Action handlers dispatch stable reducer actions.

4. **Tactile Web Audio API Synthesizer (`audioFeedback.js`)**:
   - Real, lightweight audio feedback with an exponential gain envelope to prevent audio pops.
   - Lazy singleton AudioContext adhering to browser autoplay policies.
   - Includes full Mute / Unmute controls (`M` key or UI toggle).

5. **Accessibility (a11y)**:
   - Primary count output uses `role="status"`, `aria-live="polite"`, and `aria-atomic="true"` for screen-reader compatibility.
   - Full keyboard navigation: <kbd>Space</kbd> / <kbd>↑</kbd> to Increment, <kbd>↓</kbd> to Decrement, <kbd>R</kbd> to Reset, <kbd>M</kbd> to Mute.
   - Keyboard listener safely ignores interactive form fields (`input`, `textarea`, `select`).

6. **Lean Responsive CSS**:
   - Lightweight stylesheet utilizing native CSS custom properties.
   - Seamless Light & Dark mode support with automatic system `prefers-color-scheme` fallback.
   - Mobile-first layout with touch-friendly targets (minimum 44x44px).

---

## 📁 Project Structure

```text
counter/
├── index.html                   # HTML entry with responsive viewport & fonts
├── package.json                 # Dependencies (React 18, Vite, Lucide) & test scripts
├── vite.config.js               # Vite bundler config
├── test/
│   └── counter.test.js          # Automated unit test suite testing counterReducer
└── src/
    ├── main.jsx                 # React DOM mount point
    ├── index.css                # CSS custom properties & global reset
    ├── App.jsx                  # Main application orchestrator & state hooks
    ├── App.css                  # Component layout, themes & responsive breakpoints
    ├── reducer/
    │   └── counterReducer.js    # Pure deterministic state reducer
    ├── utils/
    │   └── audioFeedback.js     # Singleton Web Audio API synthesizer
    └── components/
        ├── CounterDisplay.jsx   # Accessible count readout & status tags
        ├── CounterControls.jsx  # Increment, Decrement, Reset & Step selector
        └── RealTimeTracker.jsx  # Session analytics & click distribution
```

---

## 🧪 Verification & Testing

```bash
# Run unit test suite
npm test

# Build optimized production bundle
npm run build

# Start local development server
npm run dev
```
Accessible locally at `http://localhost:3000/`.
