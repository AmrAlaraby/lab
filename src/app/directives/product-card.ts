import { Directive, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appProductCard]'
})
export class ProductCard {

  constructor(private el : ElementRef,private renderer: Renderer2) {
    this.renderer.setStyle(this.el.nativeElement, 'border', '1px solid #ccc');
    this.renderer.setStyle(this.el.nativeElement, 'border-radius', '25px');
    this.renderer.setStyle(this.el.nativeElement, 'padding', '10px');
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 2px 5px rgba(0, 0, 0, 0.1)');
  
   }

}
