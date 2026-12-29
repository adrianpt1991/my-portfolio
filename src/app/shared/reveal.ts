import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';
import { prefersReducedMotion, riseIn } from './motion';

/**
 * Makes an element appear the first time it scrolls into view.
 *
 * The observer itself hides the element, and only while it is below the screen. So nothing on screen
 * ever disappears, and everything stays visible if the observer does not run.
 */
@Directive({
  selector: '[appReveal]',
  host: {
    // The keyboard can reach a hidden element before the scroll does
    '(focusin)': 'reveal()',
  },
})
export class Reveal {
  /** Milliseconds to wait, to stagger elements that appear together. */
  readonly revealDelay = input(0);

  private element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;
  private hidden = false;

  constructor() {
    afterNextRender(() => this.observe());
    inject(DestroyRef).onDestroy(() => this.observer?.disconnect());
  }

  protected reveal() {
    if (!this.hidden) return;
    this.hidden = false;
    this.observer?.disconnect();
    this.element.style.opacity = '';
    riseIn(this.element, { delay: this.revealDelay() });
  }

  private observe() {
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) return;
    this.observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (this.hidden) {
          if (entry.isIntersecting) this.reveal();
        } else if (entry.boundingClientRect.top < innerHeight) {
          this.observer?.disconnect();
        } else {
          this.hidden = true;
          this.element.style.opacity = '0';
        }
      },
      // Wait until the element is slightly inside the screen, so the movement can be seen
      { rootMargin: '0px 0px -8% 0px' }
    );
    this.observer.observe(this.element);
  }
}
