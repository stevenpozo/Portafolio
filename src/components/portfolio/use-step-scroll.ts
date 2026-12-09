import { useCallback, useEffect, type RefObject } from 'react';

// Shortest time between two steps while the wheel keeps turning.
const STEP_COOLDOWN_MS = 420;
// A pause this long starts a new wheel gesture.
const GESTURE_GAP_MS = 160;
// Smaller deltas are the tail of a momentum scroll, not a new push.
const MIN_PUSH_PX = 40;
// Until the smooth scroll settles, count the next step from its target.
const SETTLE_MS = 900;

// While the section is pinned, the wheel moves one project at a time and keeps
// advancing if it keeps turning. Touch and keyboard keep native scrolling.
export function useStepScroll(ref: RefObject<HTMLElement | null>, count: number, enabled: boolean) {
  const measure = useCallback(() => {
    const section = ref.current;
    if (!section) return null;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const step = (section.offsetHeight - window.innerHeight) / (count - 1);
    return { top, step, position: (window.scrollY - top) / step };
  }, [ref, count]);

  const goTo = useCallback((index: number) => {
    const metrics = measure();
    if (metrics) window.scrollTo({ top: metrics.top + index * metrics.step, behavior: 'smooth' });
  }, [measure]);

  useEffect(() => {
    if (!enabled) return;
    let lastEvent = 0;
    let lastStep = -Infinity;
    let lastDelta = 0;
    let lastSize = 0;
    let target = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const metrics = measure();
      if (!metrics) return;
      const { position } = metrics;
      if (position < -0.05 || position > count - 0.95) return;
      const now = performance.now();
      const direction = Math.sign(event.deltaY);
      // Some browsers report lines instead of pixels.
      const size = Math.abs(event.deltaY) * (event.deltaMode === 1 ? 40 : 1);
      // Trackpad momentum fades out; a wheel the user keeps turning does not.
      const intended = now - lastEvent > GESTURE_GAP_MS || (size >= MIN_PUSH_PX && size >= lastSize) || direction !== Math.sign(lastDelta);
      const reversed = lastDelta !== 0 && direction !== Math.sign(lastDelta);
      const ready = intended && (reversed || now - lastStep > STEP_COOLDOWN_MS);
      lastEvent = now;
      lastDelta = event.deltaY;
      lastSize = size;
      const next = (now - lastStep < SETTLE_MS ? target : Math.round(position)) + direction;
      // Leaving the first or last project scrolls the page as usual.
      if ((next < 0 || next > count - 1) && (ready || now - lastStep > SETTLE_MS)) return;
      event.preventDefault();
      if (!ready || next < 0 || next > count - 1) return;
      lastStep = now;
      target = next;
      goTo(next);
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [enabled, count, measure, goTo]);

  return goTo;
}
