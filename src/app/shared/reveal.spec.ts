import { Component, provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Reveal } from './reveal';

@Component({
  imports: [Reveal],
  template: `
    <p id="top" appReveal>On screen</p>
    <div style="height: 300vh"></div>
    <p id="bottom" appReveal [revealDelay]="80"><button>Below</button></p>
    <div style="height: 100vh"></div>
  `
})
class Page {}

describe('Reveal', () => {
  let fixture: ComponentFixture<Page>;

  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  const get = (id: string) => (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('#' + id)!;
  const opacity = (id: string) => getComputedStyle(get(id)).opacity;

  async function render() {
    fixture = TestBed.createComponent(Page);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    await wait(100);
  }

  beforeEach(() => {
    scrollTo({ top: 0, behavior: 'instant' });
    TestBed.configureTestingModule({ imports: [Page], providers: [provideZonelessChangeDetection()] });
  });

  it('should only hide what is below the screen', async () => {
    await render();
    expect(opacity('top')).toBe('1');
    expect(get('top').getAnimations().length).toBe(0);
    expect(opacity('bottom')).toBe('0');
  });

  it('should reveal an element when it scrolls into view, once', async () => {
    await render();
    const animate = spyOn(get('bottom'), 'animate').and.callThrough();
    for (let i = 0; i < 2; i++) {
      get('bottom').scrollIntoView({ block: 'center', behavior: 'instant' });
      await wait(100);
      scrollTo({ top: 0, behavior: 'instant' });
      await wait(100);
    }
    expect(animate).toHaveBeenCalledTimes(1);
    expect((animate.calls.first().args[1] as KeyframeAnimationOptions).delay).toBe(80);
    await Promise.all(get('bottom').getAnimations().map((animation) => animation.finished));
    expect(opacity('bottom')).toBe('1');
  });

  it('should reveal an element that receives the focus', async () => {
    await render();
    expect(opacity('bottom')).toBe('0');
    get('bottom').querySelector('button')!.focus({ preventScroll: true });
    await Promise.all(get('bottom').getAnimations().map((animation) => animation.finished));
    expect(opacity('bottom')).toBe('1');
  });

  it('should hide nothing with reduced motion', async () => {
    spyOn(window, 'matchMedia').and.returnValue({ matches: true } as MediaQueryList);
    await render();
    expect(opacity('bottom')).toBe('1');
  });

  it('should hide nothing when there is no observer', async () => {
    const original = window.IntersectionObserver;
    delete (window as Partial<typeof window>).IntersectionObserver;
    try {
      await render();
      expect(opacity('bottom')).toBe('1');
    } finally {
      window.IntersectionObserver = original;
    }
  });
});
