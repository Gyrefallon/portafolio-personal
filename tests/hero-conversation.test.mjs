import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initHeroConversation } from '../src/lib/hero-conversation.ts';

globalThis.matchMedia = () => { throw new Error('Match media mock not set'); };
globalThis.getComputedStyle = () => ({ getPropertyValue: () => '' });

function setup(t, reduced = false) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const motion = Object.assign(new EventTarget(), { matches: reduced });
  t.mock.method(globalThis, 'matchMedia', () => motion);
  const tracks = [];
  function track(name) {
    return { animate(keyframes, options) {
      const { promise: finished, resolve: finish, reject } = Promise.withResolvers();
      void finished.catch(() => {}); // A real Animation marks the rejected cancel promise as handled.
      const animation = { finished, finish, cancel: () => reject(new DOMException('Cancelled', 'AbortError')) };
      tracks.push({ name, keyframes, options, ...animation });
      return animation;
    } };
  }
  const button = Object.assign(new EventTarget(), { hidden: true, textContent: '', dataset: { pauseLabel: 'Pause', playLabel: 'Play' } });
  const stages = ['customer', 'lookup', 'agent', 'reply'].map(track);
  const indicators = ['lookup-spinner', 'agent-spinner'].map(track);
  const checks = ['lookup-check', 'agent-check'].map(track);
  const root = {
    querySelector: () => button,
    querySelectorAll: (selector) => ({ '[data-chat-step]': stages, '[data-chat-progress]': indicators, '[data-chat-check]': checks })[selector]
  };
  initHeroConversation(root);
  return { tracks, motion, button };
}

test('the chat plays in order and waits a full minute from the end of the reply', async (t) => {
  const { tracks } = setup(t);
  const stages = tracks.filter(({ name }) => ['customer', 'lookup', 'agent', 'reply'].includes(name));
  assert.deepEqual(stages.map(({ name }) => name), ['customer', 'lookup', 'agent', 'reply']);
  assert.ok(stages.every(({ options }, index) => index === 0 || options.delay > stages[index - 1].options.delay));
  for (const [step, end] of [['lookup', 'agent'], ['agent', 'reply']]) {
    const spinner = tracks.find(({ name }) => name === `${step}-spinner`);
    assert.equal(spinner.options.delay, stages.find(({ name }) => name === step).options.delay);
    assert.equal(spinner.options.delay + spinner.options.duration, stages.find(({ name }) => name === end).options.delay);
  }
  const trackCount = tracks.length;
  t.mock.timers.tick(60_000);
  assert.equal(tracks.length, trackCount, 'nothing restarts before the final reply finishes');
  tracks.find(({ name }) => name === 'reply').finish();
  await Promise.resolve();
  t.mock.timers.tick(59_999);
  assert.equal(tracks.length, trackCount);
  t.mock.timers.tick(1);
  assert.equal(tracks.length, trackCount * 2);
});

test('reduced motion stays static and pausing removes animations without scheduling a replay', async (t) => {
  const { tracks, motion, button } = setup(t, true);
  assert.equal(tracks.length, 0);
  assert.equal(button.hidden, true);
  motion.matches = false;
  motion.dispatchEvent(new Event('change'));
  assert.ok(tracks.length > 0);
  assert.equal(button.hidden, false);
  assert.equal(button.textContent, 'Pause');
  const active = tracks.length;
  tracks.find(({ name }) => name === 'reply').finish();
  await Promise.resolve();
  button.dispatchEvent(new Event('click'));
  assert.equal(button.textContent, 'Play');
  t.mock.timers.tick(120_000);
  assert.equal(tracks.length, active);
  button.dispatchEvent(new Event('click'));
  assert.equal(tracks.length, active * 2);
});
