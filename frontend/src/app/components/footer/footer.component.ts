import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MagneticDirective } from '../../directives/magnetic.directive';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, MagneticDirective],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  socials = [
    { name: 'GitHub', url: 'https://github.com/SidharthT-TechExpert' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/imsidharth-techexpert' },
    { name: 'Portfolio', url: 'https://sidhartht.online' },
    { name: 'YouTube', url: 'https://youtube.com/@ImSidhartht' },
    { name: 'Telegram', url: 'https://t.me/Sidharth_T' },
    { name: 'Instagram', url: 'https://instagram.com/im_sidhar_th' }
  ];

  scrollTo(id: string): void {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 75, behavior: 'smooth' });
  }
}