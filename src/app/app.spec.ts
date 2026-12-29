import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the header and the hero section', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header header')).not.toBeNull();
    expect(compiled.querySelector('section#home')).not.toBeNull();
  });

  it('should load every section the menu links to, even when the hero is taller than the screen', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLElement>('section#home')!.style.minHeight = '200vh';
    await new Promise((resolve) => setTimeout(resolve, 500));
    await fixture.whenStable();
    const ids = Array.from(compiled.querySelectorAll('section[id]')).map((section) => section.id);
    expect(ids).toEqual(['home', 'about', 'services', 'experience', 'projects', 'contact']);
  });

  it('should land on the section in the URL and follow the scroll from there', async () => {
    const url = location.href;
    history.replaceState(null, '', '#projects');
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;
    const active = () => compiled.querySelector('header .active-link')?.textContent?.trim();
    const settle = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await fixture.whenStable();
    };
    try {
      document.body.appendChild(compiled);
      fixture.detectChanges();
      await settle();
      expect(Math.abs(compiled.querySelector('#projects')!.getBoundingClientRect().top)).toBeLessThan(2);
      expect(active()).toBe('#projects');

      compiled.querySelector('#services')!.scrollIntoView({ behavior: 'instant' });
      await settle();
      expect(active()).toBe('#services');
    } finally {
      history.replaceState(null, '', url);
    }
  });

  it('should go back to the last position when the page reloads', async () => {
    spyOn(performance, 'getEntriesByType').and.returnValue([{ type: 'reload' } as PerformanceNavigationTiming]);
    sessionStorage.setItem('my-portfolio-scroll', '700');
    const fixture = TestBed.createComponent(App);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 500));
    await fixture.whenStable();
    expect(scrollY).toBe(700);

    scrollTo({ top: 900, behavior: 'instant' });
    dispatchEvent(new Event('pagehide'));
    expect(sessionStorage.getItem('my-portfolio-scroll')).toBe('900');
    sessionStorage.removeItem('my-portfolio-scroll');
  });
});
