import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

interface ExperienceItem {
  title: string;
  desc: string;
  items: string[];
  iconType: string;
  delay: number;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  experiences: ExperienceItem[] = [
    {
      title: 'REST API Development',
      desc: 'Designing and building structured, versioned RESTful APIs with clean routing, middleware layers, error handling, and proper HTTP semantics.',
      items: ['Resource-based routing', 'Middleware architecture', 'Error handling patterns', 'API versioning'],
      iconType: 'api',
      delay: 0
    },
    {
      title: 'Authentication & Authorization',
      desc: 'Implementing secure auth systems using JWT tokens, refresh token rotation, role-based access control (RBAC), and session management.',
      items: ['JWT & session management', 'Role-based access control', 'OAuth integration', 'Password hashing & security'],
      iconType: 'auth',
      delay: 75
    },
    {
      title: 'Database Architecture',
      desc: 'Designing efficient MongoDB schemas, writing complex aggregation pipelines, optimizing queries with indexes, and managing data relationships.',
      items: ['Schema design & modeling', 'Aggregation pipelines', 'Index optimization', 'Data migrations'],
      iconType: 'db',
      delay: 150
    },
    {
      title: 'Payment Integration',
      desc: 'Integrating Razorpay payment flows — order creation, webhook verification, refund handling, and building secure checkout experiences.',
      items: ['Razorpay order management', 'Webhook verification', 'Refund & dispute handling', 'Payment analytics'],
      iconType: 'payment',
      delay: 225
    },
    {
      title: 'Email Automation',
      desc: 'Building automated email pipelines with Nodemailer — transactional emails, booking confirmations, notifications, and HTML templating.',
      items: ['Transactional emails', 'HTML email templates', 'SMTP configuration', 'Delivery tracking'],
      iconType: 'email',
      delay: 300
    },
    {
      title: 'Deployment & DevOps',
      desc: 'Deploying full-stack applications to Render, managing environment configurations, setting up CI pipelines, and monitoring production services.',
      items: ['Render cloud deployment', 'Environment management', 'Process management', 'Production monitoring'],
      iconType: 'devops',
      delay: 375
    }
  ];
}
