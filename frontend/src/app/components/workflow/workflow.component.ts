import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { CardSpotlightDirective } from '../../directives/card-spotlight.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';

@Component({
  selector: 'app-workflow',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective, CardSpotlightDirective, MagneticDirective],
  templateUrl: './workflow.component.html',
  styleUrl: './workflow.component.scss'
})
export class WorkflowComponent {
  steps = [
    {
      num: '01',
      title: 'Understand',
      desc: 'Understand the core problem, user personas, business requirements, and constraints before writing a single line of code.',
      icon: '🎯'
    },
    {
      num: '02',
      title: 'Design',
      desc: 'Architect the schema, map API contracts, plan database indexing, and design component hierarchy.',
      icon: '📐'
    },
    {
      num: '03',
      title: 'Build',
      desc: 'Implement responsive frontends, robust backend logic, secure authentication, and 3rd party integrations with clean, testable code.',
      icon: '⚙️'
    },
    {
      num: '04',
      title: 'Deploy',
      desc: 'Deploy to production environments, configure environment variables, setup monitoring, and ensure high availability.',
      icon: '🚀'
    }
  ];

  techCloud = [
    'Angular',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Razorpay',
    'Nodemailer',
    'Render',
    'AWS EC2',
    'Cloudflare R2',
    'Redis',
    'Git',
    'GitHub',
    'Postman'
  ];
}