import test from 'node:test';
import assert from 'node:assert/strict';
import {
  counterReducer,
  INITIAL_STATE,
  ACTION_TYPES
} from '../src/reducer/counterReducer.js';

test('Initial state integrity', () => {
  assert.equal(INITIAL_STATE.count, 0);
  assert.equal(INITIAL_STATE.step, 1);
  assert.equal(INITIAL_STATE.totalClicks, 0);
  assert.equal(INITIAL_STATE.highestCount, 0);
  assert.equal(INITIAL_STATE.lowestCount, 0);
  assert.equal(INITIAL_STATE.increments, 0);
  assert.equal(INITIAL_STATE.decrements, 0);
});

test('counterReducer: INCREMENT action', () => {
  let state = { ...INITIAL_STATE, step: 2 };

  state = counterReducer(state, { type: ACTION_TYPES.INCREMENT });
  assert.equal(state.count, 2);
  assert.equal(state.totalClicks, 1);
  assert.equal(state.increments, 1);
  assert.equal(state.decrements, 0);
  assert.equal(state.highestCount, 2);
  assert.equal(state.lowestCount, 0);

  state = counterReducer(state, { type: ACTION_TYPES.INCREMENT });
  assert.equal(state.count, 4);
  assert.equal(state.totalClicks, 2);
  assert.equal(state.increments, 2);
  assert.equal(state.highestCount, 4);
});

test('counterReducer: DECREMENT action', () => {
  let state = { ...INITIAL_STATE, step: 3 };

  state = counterReducer(state, { type: ACTION_TYPES.DECREMENT });
  assert.equal(state.count, -3);
  assert.equal(state.totalClicks, 1);
  assert.equal(state.decrements, 1);
  assert.equal(state.lowestCount, -3);
  assert.equal(state.highestCount, 0);

  state = counterReducer(state, { type: ACTION_TYPES.DECREMENT });
  assert.equal(state.count, -6);
  assert.equal(state.totalClicks, 2);
  assert.equal(state.decrements, 2);
  assert.equal(state.lowestCount, -6);
});

test('counterReducer: RESET action', () => {
  const activeState = {
    count: 42,
    step: 5,
    totalClicks: 10,
    highestCount: 50,
    lowestCount: -10,
    increments: 8,
    decrements: 2
  };

  const state = counterReducer(activeState, { type: ACTION_TYPES.RESET });
  assert.equal(state.count, 0);
  assert.equal(state.totalClicks, 11);
  assert.equal(state.highestCount, 50, 'Highest count must be preserved across reset');
  assert.equal(state.lowestCount, -10, 'Lowest count must be preserved across reset');
  assert.equal(state.step, 5, 'Step setting must be preserved across reset');
});

test('counterReducer: SET_STEP action validation', () => {
  let state = counterReducer(INITIAL_STATE, { type: ACTION_TYPES.SET_STEP, payload: 10 });
  assert.equal(state.step, 10);

  // Negative step falls back to default 1
  state = counterReducer(state, { type: ACTION_TYPES.SET_STEP, payload: -5 });
  assert.equal(state.step, 1);

  // Zero falls back to 1
  state = counterReducer(state, { type: ACTION_TYPES.SET_STEP, payload: 0 });
  assert.equal(state.step, 1);

  // Non-number falls back to 1
  state = counterReducer(state, { type: ACTION_TYPES.SET_STEP, payload: 'invalid' });
  assert.equal(state.step, 1);
});

test('counterReducer: SET_COUNT action boundaries', () => {
  let state = counterReducer(INITIAL_STATE, { type: ACTION_TYPES.SET_COUNT, payload: 100 });
  assert.equal(state.count, 100);
  assert.equal(state.highestCount, 100);

  state = counterReducer(state, { type: ACTION_TYPES.SET_COUNT, payload: -50 });
  assert.equal(state.count, -50);
  assert.equal(state.lowestCount, -50);
});

test('counterReducer: Unknown action returns unchanged state', () => {
  const state = counterReducer(INITIAL_STATE, { type: 'UNKNOWN_ACTION' });
  assert.strictEqual(state, INITIAL_STATE);
});
