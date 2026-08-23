import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { CardSpotlightDirective } from '../../directives/card-spotlight.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';

@Component({
  selector: 'app-integrations',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective, CardSpotlightDirective, MagneticDirective],
  templateUrl: './integrations.component.html',
  styleUrl: './integrations.component.scss'
})
export class IntegrationsComponent {}