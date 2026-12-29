import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

export interface Project {
  title: string;
  description: string;
  imageUrl?: string;
  link?: string;
  color?: string;
}

@Component({
  selector: 'app-projects',
  imports: [NgOptimizedImage],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  projects: Project[] = [
    {
      title: 'ZIWO App',
      description: 'Cloud Contact Center Solution in the MENA Region.',
      color: 'var(--color-white)',
      link: 'https://www.ziwo.io/'
    },
    {
      title: 'Portfolio Website',
      description: 'A responsive portfolio website showcasing creative work and professional experience.',
      color: 'var(--color-navy)',
      link: 'https://adrianpt1991.github.io/my-portfolio'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management tool for teams to organize and track progress.',
      color: 'var(--color-shape)',
      link: 'https://adrianpt1991.github.io/task-manager'
    },
    {
      title: 'E-commerce store',
      description: 'E-commerce store for selling products.',
      color: 'var(--color-white)',
      link: 'https://www.hm.com.uy/'
    },
    {
      title: 'E-commerce store',
      description: 'E-commerce store for selling products.',
      color: 'var(--color-white)',
      link: 'https://betabel.com.uy/'
    },
    {
      title: 'E-commerce store',
      description: 'E-commerce store for selling products.',
      color: 'var(--color-white)',
      link: 'https://www.concesionario.mariniosport.com'
    },
  ];

  get column1Projects() {
    return this.projects.filter((_, i) => i % 3 === 0);
  }

  get column2Projects() {
    return this.projects.filter((_, i) => i % 3 === 1);
  }

  get column3Projects() {
    return this.projects.filter((_, i) => i % 3 === 2);
  }
}
