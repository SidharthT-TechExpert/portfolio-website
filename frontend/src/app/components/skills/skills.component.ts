import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { CardSpotlightDirective } from '../../directives/card-spotlight.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';

interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective, CardSpotlightDirective, MagneticDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  categories: SkillCategory[] = [
    {
      title: 'Frontend Development',
      icon: '🅰️',
      skills: ['Angular', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Responsive UI', 'HTML5/SCSS']
    },
    {
      title: 'Backend Engineering',
      icon: '🟢',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'WebSocket / Socket.io', 'Microservices', 'Clean Architecture']
    },
    {
      title: 'Database Management',
      icon: '🍃',
      skills: ['MongoDB', 'Schema Design', 'Mongoose ODM', 'Aggregation Pipelines', 'Redis Caching', 'Firebase']
    },
    {
      title: 'Payment Integration',
      icon: '💳',
      skills: ['Razorpay Gateway', 'Dynamic Signatures', 'Webhook Idempotency', 'Refund Lifecycles', 'Order Pipelines']
    },
    {
      title: 'Communication & Email',
      icon: '📧',
      skills: ['Nodemailer SMTP', 'Transactional Mail', 'Responsive HTML Templates', 'Real-Time Alerts']
    },
    {
      title: 'Deployment & DevOps',
      icon: '🚀',
      skills: ['AWS EC2', 'Cloudflare R2', 'Render', 'Vercel', 'Nginx & SSL Certbot', 'Git / GitHub']
    }
  ];
}