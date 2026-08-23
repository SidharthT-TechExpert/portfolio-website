import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { CardSpotlightDirective } from '../../directives/card-spotlight.directive';
import { animate } from 'animejs';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective, MagneticDirective, CardSpotlightDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('projectCount') projectCountEl!: ElementRef<HTMLElement>;
  @ViewChild('apiCount') apiCountEl!: ElementRef<HTMLElement>;

  activeTab: 'profile' | 'stack' | 'quickbite' | 'contact' = 'profile';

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
  private countAnim: any = null;

  ngOnInit(): void {
    this.typeRole();
  }

  ngAfterViewInit(): void {
    // Anime.js v4 count-up numbers for metric cards
    const counterObj = { projects: 0, apis: 0 };
    this.countAnim = animate(counterObj, {
      projects: 3,
      apis: 12,
      duration: 2200,
      delay: 500,
      ease: 'outExpo',
      onUpdate: () => {
        if (this.projectCountEl) {
          this.projectCountEl.nativeElement.innerText = `${Math.round(counterObj.projects)}+`;
        }
        if (this.apiCountEl) {
          this.apiCountEl.nativeElement.innerText = `${Math.round(counterObj.apis)}+`;
        }
      }
    });
  }

  ngOnDestroy(): void {
    if (this.timer) clearTimeout(this.timer);
    if (this.countAnim && this.countAnim.pause) {
      this.countAnim.pause();
    }
  }

  setTab(tab: 'profile' | 'stack' | 'quickbite' | 'contact'): void {
    this.activeTab = tab;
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