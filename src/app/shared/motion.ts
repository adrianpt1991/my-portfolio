export function prefersReducedMotion(): boolean {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Fades an element in while it rises to its place. Does nothing when the user prefers reduced motion. */
export function riseIn(element: Element, { distance = 20, duration = 500, delay = 0 } = {}) {
  if (prefersReducedMotion()) return;
  element.animate(
    [
      { opacity: 0, transform: `translateY(${distance}px)` },
      { opacity: 1, transform: 'none' },
    ],
    { duration, delay, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
  );
}
