import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Header } from './header';

describe('Header', () => {
  let fixture: ComponentFixture<Header>;
  let element: HTMLElement;
  let button: HTMLButtonElement;

  const menu = () => element.querySelector<HTMLElement>('#mobile-menu');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
    fixture = TestBed.createComponent(Header);
    element = fixture.nativeElement;
    // Only elements in the document can hold the focus
    document.body.appendChild(element);
    await fixture.whenStable();
    button = element.querySelector<HTMLButtonElement>('button[aria-controls="mobile-menu"]')!;
    button.click();
    await fixture.whenStable();
  });

  it('should open and close the menu with the button', async () => {
    expect(menu()).not.toBeNull();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    await fixture.whenStable();
    expect(menu()).toBeNull();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('should close the menu with Escape and give the focus back to the button', async () => {
    menu()!.querySelector('a')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(menu()).toBeNull();
    // The button is only visible, and focusable, on small screens
    if (getComputedStyle(button).display !== 'none') expect(document.activeElement).toBe(button);
  });

  it('should close the menu when a link is chosen', async () => {
    const link = menu()!.querySelector<HTMLAnchorElement>('a[href="#services"]')!;
    // Keep the test page where it is
    link.addEventListener('click', (event) => event.preventDefault());
    link.click();
    await fixture.whenStable();
    expect(menu()).toBeNull();
  });

  it('should close the menu when the focus leaves the header', async () => {
    const link = menu()!.querySelector('a')!;
    link.dispatchEvent(new FocusEvent('focusout', { relatedTarget: button, bubbles: true }));
    await fixture.whenStable();
    expect(menu()).not.toBeNull();

    link.dispatchEvent(new FocusEvent('focusout', { relatedTarget: document.body, bubbles: true }));
    await fixture.whenStable();
    expect(menu()).toBeNull();
  });
});
