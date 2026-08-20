import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

interface Project {
  title: string;
  badge: string;
  tagline: string;
  description: string;
  features: string[];
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  delay: number;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Speak & Shine',
      badge: 'AI Communication Platform',
      tagline: 'Real-Time AI-Powered English Speaking Practice',
      description: 'An interactive conversational platform supporting real-time group chat, daily video uploads, and WebSocket communication with security-focused engineering and Groq AI integration.',
      features: [
        'Real-time group chat & WebSocket rooms',
        'Daily video upload pipeline with Cloudflare R2',
        'Groq API integration for conversational feedback',
        'Redis caching & session acceleration'
      ],
      techStack: ['Node.js', 'React', 'MongoDB', 'Redis', 'Socket.io', 'Groq API', 'Cloudflare R2'],
      githubUrl: 'https://github.com/SidharthT-TechExpert',
      demoUrl: 'https://sidhartht.online',
      delay: 0
    },
    {
      title: 'Electro',
      badge: 'Full-Stack E-Commerce',
      tagline: 'Multi-Variant E-Commerce & Order Management Engine',
      description: 'A production-scale e-commerce platform built with robust stock reservation mechanisms, Razorpay checkout, automated wallet credits, and extensive reporting dashboards.',
      features: [
        'Multi-variant product catalog & inventory reservation',
        'Razorpay payment checkout & webhook processing',
        'Digital wallet, referral credits & coupon system',
        'Refund handling, product returns & PDF/Excel reports'
      ],
      techStack: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'Tailwind CSS', 'Razorpay'],
      githubUrl: 'https://github.com/SidharthT-TechExpert',
      demoUrl: 'https://sidhartht.online',
      delay: 100
    },
    {
      title: 'Attendance Tracker',
      badge: 'Full-Stack Web App',
      tagline: 'Institutional Attendance Management System',
      description: 'A real-time attendance management solution with strict role-based access control, automated reporting, and dynamic session tracking.',
      features: [
        'Comprehensive student attendance logs & metrics',
        'Role-based access control (Admin, Teacher, Student)',
        'Real-time data synchronization with Firebase'
      ],
      techStack: ['Node.js', 'Express.js', 'Firebase', 'Bootstrap'],
      githubUrl: 'https://github.com/SidharthT-TechExpert',
      delay: 200
    }
  ];
}