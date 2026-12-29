import { Component, signal } from '@angular/core';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-experience',
  imports: [Reveal],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {
  selectedTab = signal<'education' | 'experience'>('experience');

  selectTab(tab: 'education' | 'experience') {
    this.selectedTab.set(tab);
  }
}
