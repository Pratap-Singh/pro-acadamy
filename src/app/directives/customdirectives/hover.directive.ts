import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHover]'
})
export class HoverDirective {

  constructor(private element: ElementRef, private render: Renderer2) { }

 @HostListener('mouseenter') onmouseover(){
    this.render.setStyle(this.element.nativeElement, 'margin', '20px 20px');
    this.render.setStyle(this.element.nativeElement, 'padding', '8px 15px');
    this.render.setStyle(this.element.nativeElement, 'backgroundColor', 'yellow');
    this.render.setStyle(this.element.nativeElement, 'transition', '0.5s');
  }
  
 @HostListener('mouseleave') onmouseout(){
  this.render.setStyle(this.element.nativeElement, 'margin', '10px 5px');
  this.render.setStyle(this.element.nativeElement, 'padding', '4px 5px');
  this.render.setStyle(this.element.nativeElement, 'transition', '0.5s');
  this.render.setStyle(this.element.nativeElement, 'backgroundColor', 'greenyellow');
}

}
