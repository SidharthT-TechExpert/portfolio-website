import { Directive, ElementRef, HostListener, Input, OnDestroy } from '@angular/core';
import { animate } from 'animejs';

@Directive({
  selector: '[magnetic]',
  standalone: true
})
export class MagneticDirective implements OnDestroy {
  @Input() strength: number = 25; // Maximum movement in pixels

  private animation: any = null;

  constructor(private el: ElementRef<HTMLElement>) {}

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    const rect = this.el.nativeElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (event.clientX - centerX) / (rect.width / 2);
    const deltaY = (event.clientY - centerY) / (rect.height / 2);

    const moveX = deltaX * this.strength;
    const moveY = deltaY * this.strength;

    if (this.animation && this.animation.pause) {
      this.animation.pause();
    }

    this.animation = animate(this.el.nativeElement, {
      translateX: moveX,
      translateY: moveY,
      duration: 300,
      ease: 'outQuad'
    });
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.animation && this.animation.pause) {
      this.animation.pause();
    }

    this.animation = animate(this.el.nativeElement, {
      translateX: 0,
      translateY: 0,
      duration: 650,
      ease: 'outElastic(1, .6)'
    });
  }

  ngOnDestroy(): void {
    if (this.animation && this.animation.pause) {
      this.animation.pause();
    }
  }
}
