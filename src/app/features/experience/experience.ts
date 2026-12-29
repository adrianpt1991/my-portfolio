import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {
  selectedTab = signal<'education' | 'experience'>('experience');

  selectTab(tab: 'education' | 'experience') {
    this.selectedTab.set(tab);
  }
}
