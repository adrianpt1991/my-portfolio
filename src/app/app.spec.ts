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
});
