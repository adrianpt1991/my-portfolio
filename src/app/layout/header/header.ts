import { NgOptimizedImage } from '@angular/common';
import { afterEveryRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [NgOptimizedImage],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  readonly links = [
    { id: 'home', label: '#home' },
    { id: 'about', label: '#about-me' },
    { id: 'services', label: '#services' },
    { id: 'experience', label: '#experience' },
    { id: 'projects', label: '#projects' },
  ];
  menuOpen = signal(false);
  private menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');
  activeSection = signal<'home'|'about'|'services'|'experience'|'projects'>('home');

  private destroyRef = inject(DestroyRef);
  private obs?: IntersectionObserver;
  private observed = new Set<Element>(); // avoid double-observing
  /**
   * The browser looks for the section in the URL before @defer adds it, so a new visit has to go there by hand.
   * When reloading or going back, the browser restores the last position instead.
   */
  private isNewVisit = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type === 'navigate';

  constructor() {
    // Runs after *every* render; perfect for picking up @defer’ed content as it appears.
    afterEveryRender(() => {
      // Lazily create the observer once
      if (!this.obs) {
        this.obs = new IntersectionObserver(
          (entries) => {
            const current = entries.find((e) => e.isIntersecting);
            if (current) this.activeSection.set(current.target.id as any);
          },
          {
            // The active section is the one crossing the middle of the screen, whatever its height
            rootMargin: '-50% 0px -50% 0px',
          }
        );

        this.destroyRef.onDestroy(() => this.obs?.disconnect());
      }

      // Find any *new* sections that just got rendered by @defer
      const sections = document.querySelectorAll<HTMLElement>('section[id]');
      sections.forEach((s) => {
        if (!this.observed.has(s)) {
          this.obs!.observe(s);
          this.observed.add(s);
          if (this.isNewVisit && s.id === location.hash.slice(1) && scrollY === 0) s.scrollIntoView({ behavior: 'instant' });
        }
      });
    });
  }

  closeMenu() {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.menuButton().nativeElement.focus();
  }

  isActive(id: string) {
    return this.activeSection() === id;
  }
}
