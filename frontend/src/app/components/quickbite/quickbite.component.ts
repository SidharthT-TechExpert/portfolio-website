import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

interface FeatureGroup {
  category: string;
  icon: string;
  color: string;
  items: string[];
}

@Component({
  selector: 'app-quickbite',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './quickbite.component.html',
  styleUrl: './quickbite.component.scss'
})
export class QuickbiteComponent {
  selectedTab = 'all';

  techStack = [
    { name: 'Angular', type: 'Frontend', color: 'border-red-500/30 text-red-400 bg-red-500/10' },
    { name: 'TypeScript', type: 'Frontend', color: 'border-blue-500/30 text-blue-400 bg-blue-500/10' },
    { name: 'JavaScript', type: 'Frontend', color: 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10' },
    { name: 'Node.js', type: 'Backend', color: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' },
    { name: 'Express.js', type: 'Backend', color: 'border-slate-400/30 text-slate-300 bg-slate-400/10' },
    { name: 'MongoDB', type: 'Database', color: 'border-green-500/30 text-green-400 bg-green-500/10' },
    { name: 'Razorpay', type: 'Payments', color: 'border-blue-600/30 text-blue-300 bg-blue-600/10' },
    { name: 'Nodemailer', type: 'Email', color: 'border-indigo-500/30 text-indigo-400 bg-indigo-500/10' },
    { name: 'Render', type: 'Deployment', color: 'border-teal-500/30 text-teal-400 bg-teal-500/10' }
  ];

  featureGroups: FeatureGroup[] = [
    {
      category: 'Customer Experience',
      icon: '🍽️',
      color: 'from-blue-500/20 to-indigo-500/5',
      items: [
        'Browse restaurants & view complete details',
        'Real-time table availability checking',
        'Advance pre-booking & instant spot booking',
        'Table number based direct reservations',
        'Digital interactive menu exploration',
        'Premium & non-premium menu tier options'
      ]
    },
    {
      category: 'Restaurant Management',
      icon: '🏢',
      color: 'from-indigo-500/20 to-purple-500/5',
      items: [
        'Multi-branch restaurant configuration',
        'Dynamic menu & category management',
        'Product pricing & inventory control',
        'Physical table floor layout management',
        'Staff allocation & role assignments',
        'Real-time ingredient & stock tracking'
      ]
    },
    {
      category: 'Manager Dashboard',
      icon: '👨‍💼',
      color: 'from-purple-500/20 to-pink-500/5',
      items: [
        'Role-based secure manager authentication',
        'Live dining room monitoring & occupancy',
        'Hotel details & operational hour settings',
        'Menu creation, editing & price overrides',
        'Staff supervision (block/unblock controls)',
        'Fingerprint-related auth security workflow'
      ]
    },
    {
      category: 'Staff & Kitchen Workflow',
      icon: '👨‍🍳',
      color: 'from-amber-500/20 to-orange-500/5',
      items: [
        'Live table reservation alerts & audio pings',
        'Upcoming booking schedule notifications',
        'Spot booking assistance for walk-ins',
        'Kitchen display system (KDS) order queue',
        'Order preparation & table status workflow'
      ]
    },
    {
      category: 'Digital Billing & Invoicing',
      icon: '💳',
      color: 'from-emerald-500/20 to-teal-500/5',
      items: [
        'Table-based automated bill generation',
        'Instant Razorpay digital checkout integration',
        'Customizable receipt thermal printing support',
        'Table number identification & split bills'
      ]
    }
  ];
}