import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-services',
  imports: [NgOptimizedImage, Reveal],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {

}
