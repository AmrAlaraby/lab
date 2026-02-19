import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHoverCard]'
})
export class HoverCard {

  @Input() hoverScale: number = 1.05;
  transitionDuration: string = '0.3s';
  @Input() hoverShadow: string = '20px 15px 8px rgba(0, 0, 0, 0.2)';
  constructor(private el : ElementRef,private renderer :Renderer2) {
    this.renderer.setStyle(this.el.nativeElement, 'transition', `transform ${this.transitionDuration}, box-shadow ${this.transitionDuration}`);
   }

  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(this.el.nativeElement, 'transform', `scale(${this.hoverScale})`);
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', this.hoverShadow);
  }
  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'scale(1)');
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 2px 5px rgba(0, 0, 0, 0.1)');
  }
}
