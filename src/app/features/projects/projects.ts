import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';
import { riseIn } from '../../shared/motion';
import { Reveal } from '../../shared/reveal';
import { CATEGORIES, Project, PROJECTS, ProjectCategory } from './projects.data';

const PAGE_SIZE = 9;
/** Quicker than the reveal on scroll, because it answers a click. */
const CARDS_IN = { distance: 12, duration: 300 };

export interface ProjectCard {
  project: Project;
  number: string;
  dark: boolean;
}

/** Deals projects out row by row, so the first row reads 1, 2, 3 and tones always alternate. */
export function toColumns(projects: Project[], count: number): ProjectCard[][] {
  const columns: ProjectCard[][] = Array.from({ length: count }, () => []);
  projects.forEach((project, i) => {
    const column = i % count;
    const row = Math.floor(i / count);
    columns[column].push({
      project,
      number: String(PROJECTS.indexOf(project) + 1).padStart(2, '0'),
      dark: (column + row) % 2 === 0,
    });
  });
  return columns;
}

@Component({
  selector: 'app-projects',
  imports: [Reveal],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  private injector = inject(Injector);
  private dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private cards = viewChild.required<ElementRef<HTMLElement>>('cards');

  readonly categories = CATEGORIES;
  readonly filter = signal<ProjectCategory | 'all'>('all');
  readonly showAll = signal(false);
  readonly columnCount = signal(1);

  readonly filtered = computed(() => {
    const filter = this.filter();
    return PROJECTS.filter((p) => filter === 'all' || p.category === filter);
  });
  readonly visible = computed(() => this.showAll() ? this.filtered() : this.filtered().slice(0, PAGE_SIZE));
  /** Projects beyond the first page: the ones "Show more" and "Show less" toggle. */
  readonly extraCount = computed(() => Math.max(0, this.filtered().length - PAGE_SIZE));
  readonly columns = computed(() => toColumns(this.visible(), this.columnCount()));

  readonly selected = signal<Project | null>(null);
  /** True while the case study fades out. */
  readonly closing = signal(false);
  readonly caseStudyBlocks = computed(() => {
    const study = this.selected()?.caseStudy;
    if (!study) return [];
    return [
      { label: 'Problem', text: study.problem },
      { label: 'My role', text: study.role },
      { label: 'Solution', text: study.solution },
      { label: 'Result', text: study.result },
    ].filter((block) => block.text);
  });
  /** True when the current press started outside the dialog, so selecting text never closes it. */
  protected pressedBackdrop = false;

  constructor() {
    const three = matchMedia('(min-width: 1024px)');
    const two = matchMedia('(min-width: 640px)');
    const update = () => this.columnCount.set(three.matches ? 3 : two.matches ? 2 : 1);
    update();
    three.addEventListener('change', update);
    two.addEventListener('change', update);
    inject(DestroyRef).onDestroy(() => {
      three.removeEventListener('change', update);
      two.removeEventListener('change', update);
    });
  }

  setFilter(filter: ProjectCategory | 'all') {
    const changed = filter !== this.filter();
    this.filter.set(filter);
    this.showAll.set(false);
    if (changed) afterNextRender(() => riseIn(this.cards().nativeElement, CARDS_IN), { injector: this.injector });
  }

  showMore() {
    const added = this.filtered().slice(PAGE_SIZE);
    this.showAll.set(true);
    afterNextRender(() => {
      // The button moves below the new cards, so move the focus to the first one
      this.focusCard(added[0].id);
      for (const { id } of added) {
        const card = this.cardControl(id)?.closest('article');
        if (card) riseIn(card, CARDS_IN);
      }
    }, { injector: this.injector });
  }

  showLess(button: HTMLElement) {
    this.showAll.set(false);
    // The page gets shorter, so keep the button in view instead of landing on the next section
    afterNextRender(() => button.scrollIntoView({ block: 'center', behavior: 'instant' }), { injector: this.injector });
  }

  openCaseStudy(project: Project) {
    this.selected.set(project);
    // Wait for the content, so the dialog opens with the focus on its close button
    afterNextRender(() => this.dialog().nativeElement.showModal(), { injector: this.injector });
  }

  onDialogClick(event: MouseEvent) {
    const dialog = this.dialog().nativeElement;
    if (this.pressedBackdrop && event.target === dialog) this.closeCaseStudy();
  }

  closeCaseStudy(event?: Event) {
    // Escape closes the dialog at once, before it can fade out
    event?.preventDefault();
    if (this.closing()) return;
    this.closing.set(true);
    afterNextRender(async () => {
      const dialog = this.dialog().nativeElement;
      // There are no animations to wait for with reduced motion
      await Promise.allSettled(dialog.getAnimations({ subtree: true }).map((animation) => animation.finished));
      dialog.close();
    }, { injector: this.injector });
  }

  onDialogClose() {
    this.closing.set(false);
    // Browsers restore the focus too, except Safari, which does not focus buttons on click
    const project = this.selected();
    if (project) this.focusCard(project.id);
  }

  private focusCard(id: string) {
    this.cardControl(id)?.focus({ preventScroll: true });
  }

  /** The button or link that covers the card. */
  private cardControl(id: string) {
    return document.getElementById(`project-${id}`);
  }
}
