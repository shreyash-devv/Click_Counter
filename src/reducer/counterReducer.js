/**
 * Deterministic Counter State Reducer
 * Pure function with zero side effects. Ensures strict state consistency.
 */

export const INITIAL_STATE = {
  count: 0,
  step: 1,
  totalClicks: 0,
  highestCount: 0,
  lowestCount: 0,
  increments: 0,
  decrements: 0
};

export const ACTION_TYPES = {
  INCREMENT: 'INCREMENT',
  DECREMENT: 'DECREMENT',
  RESET: 'RESET',
  SET_STEP: 'SET_STEP',
  SET_COUNT: 'SET_COUNT'
};

/**
 * Validates and limits a numeric value within safe integer boundaries.
 */
function clampSafeInteger(value) {
  if (value > Number.MAX_SAFE_INTEGER) return Number.MAX_SAFE_INTEGER;
  if (value < Number.MIN_SAFE_INTEGER) return Number.MIN_SAFE_INTEGER;
  return value;
}

/**
 * Counter state reducer function.
 * @param {typeof INITIAL_STATE} state
 * @param {{ type: string, payload?: any }} action
 * @returns {typeof INITIAL_STATE}
 */
export function counterReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.INCREMENT: {
      const step = state.step > 0 ? state.step : 1;
      const nextCount = clampSafeInteger(state.count + step);

      return {
        ...state,
        count: nextCount,
        totalClicks: state.totalClicks + 1,
        increments: state.increments + 1,
        highestCount: Math.max(state.highestCount, nextCount),
        lowestCount: Math.min(state.lowestCount, nextCount)
      };
    }

    case ACTION_TYPES.DECREMENT: {
      const step = state.step > 0 ? state.step : 1;
      const nextCount = clampSafeInteger(state.count - step);

      return {
        ...state,
        count: nextCount,
        totalClicks: state.totalClicks + 1,
        decrements: state.decrements + 1,
        highestCount: Math.max(state.highestCount, nextCount),
        lowestCount: Math.min(state.lowestCount, nextCount)
      };
    }

    case ACTION_TYPES.RESET: {
      return {
        ...state,
        count: 0,
        totalClicks: state.totalClicks + 1,
        highestCount: Math.max(state.highestCount, 0),
        lowestCount: Math.min(state.lowestCount, 0)
      };
    }

    case ACTION_TYPES.SET_STEP: {
      const rawStep = Number(action.payload);
      const validStep = Number.isFinite(rawStep) && rawStep > 0 ? Math.floor(rawStep) : 1;

      return {
        ...state,
        step: validStep
      };
    }

    case ACTION_TYPES.SET_COUNT: {
      const rawCount = Number(action.payload);
      if (!Number.isFinite(rawCount)) return state;
      const nextCount = clampSafeInteger(Math.floor(rawCount));

      return {
        ...state,
        count: nextCount,
        highestCount: Math.max(state.highestCount, nextCount),
        lowestCount: Math.min(state.lowestCount, nextCount)
      };
    }

    default:
      return state;
  }
}
