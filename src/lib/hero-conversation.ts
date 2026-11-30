const replayDelay = 60_000;
const entrances = [220, 1_080, 1_770, 2_550];
const motionQuery = '(prefers-reduced-motion: reduce)';

export function initHeroConversation(root: HTMLElement): void {
  const steps = [...root.querySelectorAll<HTMLElement>('[data-chat-step]')];
  const progress = [...root.querySelectorAll<HTMLElement>('[data-chat-progress]')];
  const checks = [...root.querySelectorAll<HTMLElement>('[data-chat-check]')];
  const toggle = root.querySelector<HTMLButtonElement>('[data-chat-toggle]');
  const pauseLabel = toggle?.dataset.pauseLabel;
  const playLabel = toggle?.dataset.playLabel;
  if (!toggle || !pauseLabel || !playLabel || steps.length !== 4 || progress.length !== 2 || checks.length !== 2 ||
    typeof steps[0].animate !== 'function' || typeof matchMedia !== 'function') return;

  const motion = matchMedia(motionQuery);
  const easing = getComputedStyle(root).getPropertyValue('--ease-expo').trim() || 'ease-out';
  let active: Animation[] = [];
  let paused = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function stop() {
    clearTimeout(timer);
    for (const animation of active) animation.cancel();
    active = [];
  }

  function play() {
    if (paused || motion.matches) return;
    stop();
    const messages = steps.map((step, index) => step.animate([
      { opacity: 0, transform: 'translateY(6%)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { delay: entrances[index], duration: 240, easing, fill: 'backwards' }));
    const run = [...messages];
    for (const [index, spinner] of progress.entries()) {
      const delay = entrances[index + 1];
      const duration = entrances[index + 2] - delay;
      run.push(spinner.animate([
        { opacity: 1, transform: 'rotate(0turn)' },
        { opacity: 1, transform: 'rotate(1turn)' }
      ], { delay, duration }));
      run.push(checks[index].animate([{ opacity: 0 }, { opacity: 0 }], { delay, duration }));
    }
    active = run;
    void messages[3].finished.then(() => {
      if (active === run) timer = setTimeout(play, replayDelay);
    }, () => { /* Cancellation leaves the static transcript visible. */ });
  }

  const sync = () => {
    toggle.hidden = motion.matches;
    toggle.textContent = paused ? playLabel : pauseLabel;
    if (paused || motion.matches) stop();
    else play();
  };

  toggle.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  motion.addEventListener('change', sync);
  sync();
}
