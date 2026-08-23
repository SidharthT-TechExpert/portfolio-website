import { Component, OnInit, OnDestroy, HostListener, NgZone, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-custom-cursor',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Custom Cursor Outer Ring -->
    <div 
      #cursorRing 
      class="custom-cursor-ring fixed top-0 left-0 pointer-events-none z-[9999] rounded-full transition-transform duration-75"
      [class.is-hovering]="isHovering"
      [class.is-clicking]="isClicking">
    </div>

    <!-- Custom Cursor Center Glowing Dot -->
    <div 
      #cursorDot 
      class="custom-cursor-dot fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
      [class.is-hovering]="isHovering"
      [class.is-clicking]="isClicking">
    </div>
  `,
  styles: [`
    :host {
      display: block;
      pointer-events: none;
    }

    .custom-cursor-dot {
      width: 7px;
      height: 7px;
      background: #818cf8;
      box-shadow: 0 0 10px #818cf8, 0 0 20px #6366f1;
      transform: translate(-50%, -50%);
      transition: width 0.2s cubic-bezier(0.25, 1, 0.5, 1), 
                  height 0.2s cubic-bezier(0.25, 1, 0.5, 1), 
                  background-color 0.2s ease, 
                  box-shadow 0.2s ease;
      will-change: transform;
    }

    .custom-cursor-ring {
      width: 34px;
      height: 34px;
      border: 1.5px solid rgba(129, 140, 248, 0.55);
      background: radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%);
      box-shadow: 0 0 14px rgba(99, 102, 241, 0.2), inset 0 0 8px rgba(129, 140, 248, 0.15);
      transform: translate(-50%, -50%);
      transition: width 0.3s cubic-bezier(0.25, 1, 0.5, 1), 
                  height 0.3s cubic-bezier(0.25, 1, 0.5, 1), 
                  border-color 0.3s ease, 
                  background 0.3s ease, 
                  box-shadow 0.3s ease;
      will-change: transform;
    }

    /* Hover States (Buttons, Links, Cards) */
    .custom-cursor-ring.is-hovering {
      width: 54px;
      height: 54px;
      border-color: #818cf8;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.18) 0%, rgba(245, 158, 11, 0.08) 60%, transparent 100%);
      box-shadow: 0 0 25px rgba(99, 102, 241, 0.45), inset 0 0 12px rgba(129, 140, 248, 0.25);
      backdrop-filter: blur(1px);
    }

    .custom-cursor-dot.is-hovering {
      width: 9px;
      height: 9px;
      background: #f59e0b;
      box-shadow: 0 0 14px #f59e0b, 0 0 25px #fbbf24;
    }

    /* Click Active State */
    .custom-cursor-ring.is-clicking {
      width: 26px;
      height: 26px;
      border-color: #f59e0b;
      transform: translate(-50%, -50%) scale(0.85);
    }

    .custom-cursor-dot.is-clicking {
      transform: translate(-50%, -50%) scale(1.4);
    }

    /* Hide on touch/mobile devices */
    @media (hover: none) and (pointer: coarse) {
      .custom-cursor-dot,
      .custom-cursor-ring {
        display: none !important;
      }
    }
  `]
})
export class CustomCursorComponent implements OnInit, OnDestroy {
  @ViewChild('cursorDot', { static: true }) dotRef!: ElementRef<HTMLElement>;
  @ViewChild('cursorRing', { static: true }) ringRef!: ElementRef<HTMLElement>;

  isHovering = false;
  isClicking = false;

  private mouseX = -100;
  private mouseY = -100;
  private ringX = -100;
  private ringY = -100;
  private animFrameId: number | null = null;

  constructor(private ngZone: NgZone) {}

  ngOnInit(): void {
    this.ngZone.runOutsideAngular(() => {
      this.renderLoop();
      this.attachHoverListeners();
    });
  }

  ngOnDestroy(): void {
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
    }
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;

    if (this.dotRef) {
      this.dotRef.nativeElement.style.transform = `translate3d(${this.mouseX}px, ${this.mouseY}px, 0) translate(-50%, -50%)`;
    }
  }

  @HostListener('window:mousedown')
  onMouseDown(): void {
    this.isClicking = true;
  }

  @HostListener('window:mouseup')
  onMouseUp(): void {
    this.isClicking = false;
  }

  private renderLoop = (): void => {
    this.ringX += (this.mouseX - this.ringX) * 0.16;
    this.ringY += (this.mouseY - this.ringY) * 0.16;

    if (this.ringRef) {
      this.ringRef.nativeElement.style.transform = `translate3d(${this.ringX}px, ${this.ringY}px, 0) translate(-50%, -50%)`;
    }

    this.animFrameId = requestAnimationFrame(this.renderLoop);
  };

  private attachHoverListeners(): void {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isInteractive = target.closest('a, button, input, textarea, select, [magnetic], .glass-card, .badge-tag, [role="button"]');
      this.isHovering = !!isInteractive;
    };

    document.addEventListener('mouseover', handleMouseOver);
  }
}
