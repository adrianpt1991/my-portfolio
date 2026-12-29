import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Projects, toColumns } from './projects';
import { PROJECTS } from './projects.data';

describe('Projects', () => {
  let fixture: ComponentFixture<Projects>;
  let element: HTMLElement;

  const buttonWith = (text: string) =>
    Array.from(element.querySelectorAll('button')).find((b) => b.textContent?.includes(text))!;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
    fixture = TestBed.createComponent(Projects);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should have unique ids and no placeholder content', () => {
    expect(new Set(PROJECTS.map((p) => p.id)).size).toBe(PROJECTS.length);
    expect(JSON.stringify(PROJECTS)).not.toMatch(/YOUR RESULT|CONFIRMAR|"#"/);
    for (const project of PROJECTS) {
      expect(project.link || project.caseStudy).withContext(project.id).toBeTruthy();
      if (project.link) expect(project.link).toMatch(/^https:\/\//);
    }
    const ids = Array.from(element.querySelectorAll('[id]')).map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should fill the first row in order and alternate tones in every direction', () => {
    for (const count of [1, 2, 3]) {
      const columns = toColumns(PROJECTS, count);
      expect(columns.map((c) => c[0].project)).toEqual(PROJECTS.slice(0, count));
      columns.forEach((column, c) => column.forEach((card, r) => {
        if (r > 0) expect(card.dark).not.toBe(column[r - 1].dark);
        if (c > 0) expect(card.dark).not.toBe(columns[c - 1][r].dark);
      }));
    }
  });

  it('should filter by category and update the counter', async () => {
    buttonWith('Frontend').click();
    await fixture.whenStable();
    expect(buttonWith('Frontend').getAttribute('aria-pressed')).toBe('true');
    const count = PROJECTS.filter((p) => p.category === 'frontend').length;
    expect(element.querySelectorAll('article').length).toBe(count);
    expect(element.querySelector('[aria-live]')?.textContent?.trim()).toBe(`${count} projects`);
  });

  it('should show nine projects first, then all of them and back', async () => {
    const cards = () => Array.from(element.querySelectorAll('article')).map((a) => a.textContent);
    const initial = cards();
    const showMore = `Show ${PROJECTS.length - 9} more`;
    expect(initial.length).toBe(9);

    buttonWith(showMore).click();
    await fixture.whenStable();
    expect(element.querySelectorAll('article').length).toBe(PROJECTS.length);

    buttonWith('Show less').click();
    await fixture.whenStable();
    expect(cards()).toEqual(initial);
    expect(buttonWith(showMore)).toBeDefined();
  });

  it('should only offer more projects when the filter has them', async () => {
    buttonWith('Frontend').click();
    await fixture.whenStable();
    expect(buttonWith('Show')).toBeUndefined();
  });

  it('should open the case study and give the focus back when it closes', async () => {
    document.body.appendChild(element);
    const card = buttonWith('ZIWO AI Suite');
    card.click();
    await fixture.whenStable();
    const dialog = element.querySelector('dialog')!;
    expect(dialog.open).toBeTrue();
    expect(Array.from(dialog.querySelectorAll('dt')).map((dt) => dt.textContent)).toEqual(['Problem', 'My role', 'Solution', 'Result']);

    const closed = new Promise((resolve) => dialog.addEventListener('close', resolve));
    dialog.querySelector<HTMLButtonElement>('button[aria-label="Close case study"]')!.click();
    await closed;
    expect(dialog.open).toBeFalse();
    expect(document.activeElement).toBe(card);
  });

  it('should fade the case study out before closing it with Escape', async () => {
    document.body.appendChild(element);
    buttonWith('ZIWO AI Suite').click();
    await fixture.whenStable();
    const dialog = element.querySelector('dialog')!;
    const closed = new Promise((resolve) => dialog.addEventListener('close', resolve));
    const cancel = new Event('cancel', { cancelable: true });
    dialog.dispatchEvent(cancel);
    await fixture.whenStable();
    expect(cancel.defaultPrevented).toBeTrue();
    expect(dialog.open).toBeTrue();
    expect(dialog.classList).toContain('closing');
    await closed;
    await fixture.whenStable();
    expect(dialog.open).toBeFalse();
    expect(dialog.classList).not.toContain('closing');
  });

  it('should leave out the parts a case study does not have', async () => {
    buttonWith('Interior Design Blog').click();
    await fixture.whenStable();
    expect(Array.from(element.querySelectorAll('dialog dt')).map((dt) => dt.textContent)).toEqual(['Problem', 'My role', 'Solution']);
    element.querySelector('dialog')!.close();
  });

  it('should make cards without a case study a single link', () => {
    const card = Array.from(element.querySelectorAll('article')).find((a) => a.textContent?.includes('HM Office'))!;
    expect(card.querySelectorAll('a').length).toBe(1);
    expect(card.querySelector('button')).toBeNull();
  });
});
