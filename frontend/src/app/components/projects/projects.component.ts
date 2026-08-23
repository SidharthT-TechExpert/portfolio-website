import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { CardSpotlightDirective } from '../../directives/card-spotlight.directive';

export interface Project {
  title: string;
  badge: string;
  badgeColor: string;
  accentColor: string;
  tagline: string;
  description: string;
  isFeatured?: boolean;
  features: string[];
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  delay: number;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective, MagneticDirective, CardSpotlightDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'QuickBite',
      badge: 'Flagship · Smart Restaurant Platform',
      badgeColor: 'bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border-blue-400/40 text-blue-300',
      accentColor: 'card-accent-blue',
      tagline: 'Unified 4-Tier Dining & Real-Time Restaurant Management',
      description: 'An enterprise-grade smart restaurant platform connecting customers, hotels, managers, and staff. Features advance table booking, live queue synchronization, digital menu ordering, role-based manager supervision, and automated thermal billing.',
      isFeatured: true,
      features: [
        'Real-time table availability, spot booking & number reservations',
        'Multi-branch hotel configuration with custom floor plans & inventory',
        'Live manager supervisory dashboard & staff blocking controls',
        'Kitchen Display System (KDS) order queue & alert pings',
        'Table-based automated billing with Razorpay checkout & receipts'
      ],
      techStack: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'Nodemailer', 'Render'],
      githubUrl: 'https://github.com/SidharthT-TechExpert',
      demoUrl: 'https://sidhartht.online',
      delay: 0
    },
    {
      title: 'Speak & Shine',
      badge: 'AI Communication Platform',
      badgeColor: 'bg-purple-500/15 border-purple-500/30 text-purple-300',
      accentColor: 'card-accent-purple',
      tagline: 'Real-Time AI-Powered English Speaking Practice & Groups',
      description: 'An interactive conversational platform supporting real-time group chat, daily video uploads, and WebSocket communication with security-focused engineering and Groq AI conversational feedback integration.',
      features: [
        'Real-time group chat & WebSocket conversational rooms',
        'Daily video upload pipeline with Cloudflare R2 storage',
        'Groq AI API integration for instant conversational feedback',
        'Redis caching & session acceleration'
      ],
      techStack: ['Node.js', 'React', 'MongoDB', 'Redis', 'Socket.io', 'Groq AI', 'Cloudflare R2'],
      githubUrl: 'https://github.com/SidharthT-TechExpert',
      demoUrl: 'https://speak-shine.sidhartht.online',
      delay: 100
    },
    {
      title: 'Electro',
      badge: 'Full-Stack E-Commerce Engine',
      badgeColor: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
      accentColor: 'card-accent-emerald',
      tagline: 'Multi-Variant E-Commerce & Order Lifecycle Management',
      description: 'A production-scale e-commerce platform built with robust stock reservation mechanisms, Razorpay checkout, automated wallet credits, dynamic coupon codes, and extensive reporting dashboards.',
      features: [
        'Multi-variant product catalog & inventory stock reservation',
        'Razorpay payment checkout & automated webhook verification',
        'Digital wallet, referral reward credits & coupon engine',
        'Refund lifecycle, product returns & PDF/Excel sales reports'
      ],
      techStack: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'Tailwind CSS', 'Razorpay'],
      githubUrl: 'https://github.com/SidharthT-TechExpert',
      demoUrl: 'https://sidhartht.online',
      delay: 150
    },
    {
      title: 'Attendance Tracker',
      badge: 'Institutional Management App',
      badgeColor: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
      accentColor: 'card-accent-amber',
      tagline: 'Role-Based Attendance & Session Monitoring System',
      description: 'A real-time attendance management solution with strict role-based access control, automated absence reporting, and dynamic session tracking for educational institutions.',
      features: [
        'Comprehensive student attendance logs & exportable metrics',
        'Role-based access control (Admin, Teacher, Student)',
        'Real-time data synchronization with Firebase engine'
      ],
      techStack: ['Node.js', 'Express.js', 'Firebase', 'Bootstrap', 'JavaScript'],
      githubUrl: 'https://github.com/SidharthT-TechExpert',
      delay: 200
    }
  ];
}