import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  categories: SkillCategory[] = [
    {
      title: 'Frontend Development',
      icon: '🅰️',
      skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS']
    },
    {
      title: 'Backend Engineering',
      icon: '🟢',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'API Architecture', 'Server-side Development']
    },
    {
      title: 'Database Management',
      icon: '🍃',
      skills: ['MongoDB', 'Schema Design', 'Mongoose ODM', 'Aggregation Pipelines']
    },
    {
      title: 'Payment Integration',
      icon: '💳',
      skills: ['Razorpay', 'Payment Gateways', 'Webhook Verification', 'Order Workflows']
    },
    {
      title: 'Communication & Email',
      icon: '📧',
      skills: ['Nodemailer', 'Email Automation', 'SMTP Configuration', 'HTML Email Templates']
    },
    {
      title: 'Deployment & Cloud',
      icon: '🚀',
      skills: ['Render', 'Cloud Hosting', 'Environment Config', 'Process Management']
    },
    {
      title: 'Development Tools',
      icon: '🛠️',
      skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Figma']
    }
  ];
}