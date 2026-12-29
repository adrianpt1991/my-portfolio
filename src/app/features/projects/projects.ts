import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';
import { CATEGORIES, Project, PROJECTS, ProjectCategory } from './projects.data';

const PAGE_SIZE = 9;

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
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  private injector = inject(Injector);
  private dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  readonly categories = CATEGORIES;
  readonly filter = signal<ProjectCategory | 'all'>('all');
  readonly showAll = signal(false);
  readonly columnCount = signal(1);

  readonly filtered = computed(() => {
    const filter = this.filter();
    return PROJECTS.filter((p) => filter === 'all' || p.category === filter);
  });
  readonly visible = computed(() => this.showAll() ? this.filtered() : this.filtered().slice(0, PAGE_SIZE));
  readonly hiddenCount = computed(() => this.filtered().length - this.visible().length);
  readonly columns = computed(() => toColumns(this.visible(), this.columnCount()));

  readonly selected = signal<Project | null>(null);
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
    this.filter.set(filter);
    this.showAll.set(false);
  }

  showMore() {
    const firstNew = this.filtered()[PAGE_SIZE];
    this.showAll.set(true);
    // The button disappears, so move the focus to the first new card
    afterNextRender(() => this.focusCard(firstNew.id), { injector: this.injector });
  }

  openCaseStudy(project: Project) {
    this.selected.set(project);
    // Wait for the content, so the dialog opens with the focus on its close button
    afterNextRender(() => this.dialog().nativeElement.showModal(), { injector: this.injector });
  }

  onDialogClick(event: MouseEvent) {
    const dialog = this.dialog().nativeElement;
    if (this.pressedBackdrop && event.target === dialog) dialog.close();
  }

  onDialogClose() {
    // Browsers restore the focus too, except Safari, which does not focus buttons on click
    const project = this.selected();
    if (project) this.focusCard(project.id);
  }

  private focusCard(id: string) {
    document.getElementById(`project-${id}`)?.focus({ preventScroll: true });
  }
}
