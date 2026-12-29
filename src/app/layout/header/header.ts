import { NgOptimizedImage } from '@angular/common';
import { afterEveryRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';

/** Other sites on the same github.io address share the storage. */
const POSITION_KEY = 'my-portfolio-scroll';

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
  private landed = false;

  constructor() {
    this.rememberPosition();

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
        }
      });

      if (!this.landed && sections.length > 1) {
        this.landed = true;
        this.land();
      }
    });
  }

  private rememberPosition() {
    // Not history.state: browsers drop the changes made to it while the page unloads
    const save = () => sessionStorage.setItem(POSITION_KEY, String(scrollY));
    addEventListener('pagehide', save);
    this.destroyRef.onDestroy(() => removeEventListener('pagehide', save));
  }

  /**
   * The browser looks for the section in the URL, or for the position to restore, before @defer adds the sections.
   * So the page goes there by hand when they appear.
   */
  private land() {
    const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (navigation?.type === 'navigate') {
      if (scrollY === 0) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    } else {
      scrollTo({ top: Number(sessionStorage.getItem(POSITION_KEY)), behavior: 'instant' });
    }
  }

  closeMenu() {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.menuButton().nativeElement.focus();
  }

  /** Closes the menu when the keyboard moves on to the page, because it covers part of it. */
  onFocusOut(event: FocusEvent) {
    const next = event.relatedTarget as Node | null;
    if (next && !(event.currentTarget as HTMLElement).contains(next)) this.menuOpen.set(false);
  }

  isActive(id: string) {
    return this.activeSection() === id;
  }
}
