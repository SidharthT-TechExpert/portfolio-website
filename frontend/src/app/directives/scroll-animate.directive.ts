import { Directive, ElementRef, Input, OnInit, OnDestroy } from '@angular/core';
import { animate } from 'animejs';

@Directive({
  selector: '[scrollAnimate]',
  standalone: true
})
export class ScrollAnimateDirective implements OnInit, OnDestroy {
  @Input() delay: number = 0;
  @Input() distance: number = 32;

  private observer!: IntersectionObserver;
  private animation: any = null;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    const element = this.el.nativeElement;
    
    // Initial hidden state
    element.style.opacity = '0';
    element.style.transform = `translateY(${this.distance}px)`;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animation = animate(element, {
              opacity: [0, 1],
              translateY: [this.distance, 0],
              scale: [0.98, 1],
              delay: this.delay,
              duration: 850,
              ease: 'outCubic'
            });
            this.observer.unobserve(element);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.animation && this.animation.pause) {
      this.animation.pause();
    }
  }
}
