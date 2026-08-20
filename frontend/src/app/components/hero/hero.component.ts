import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit, OnDestroy {
  roles = [
    'Full-Stack Developer',
    'Backend Developer',
    'Node.js Developer',
    'JavaScript Developer',
    'Problem Solver',
    'Product Builder'
  ];

  currentRoleIndex = 0;
  displayedRole = '';
  isDeleting = false;
  typingSpeed = 100;
  timer: any;

  ngOnInit(): void {
    this.typeRole();
  }

  ngOnDestroy(): void {
    if (this.timer) clearTimeout(this.timer);
  }

  typeRole(): void {
    const fullRole = this.roles[this.currentRoleIndex];

    if (this.isDeleting) {
      this.displayedRole = fullRole.substring(0, this.displayedRole.length - 1);
      this.typingSpeed = 50;
    } else {
      this.displayedRole = fullRole.substring(0, this.displayedRole.length + 1);
      this.typingSpeed = 100;
    }

    if (!this.isDeleting && this.displayedRole === fullRole) {
      this.typingSpeed = 1800; // Pause at end of word
      this.isDeleting = true;
    } else if (this.isDeleting && this.displayedRole === '') {
      this.isDeleting = false;
      this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
      this.typingSpeed = 400; // Pause before typing next
    }

    this.timer = setTimeout(() => this.typeRole(), this.typingSpeed);
  }

  scrollTo(id: string): void {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 75;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }
}