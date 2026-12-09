import { Directive, ElementRef, HostListener, HostBinding, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appBetterhighlight]'
})
export class BetterhighlightDirective {

  constructor(private element: ElementRef, private render: Renderer2) { }

  @HostBinding('style.backgroundColor') background: string = 'green';

  @HostListener('mouseenter') onmouseover(){
    this.background = 'pink';
    this.render.setStyle(this.element.nativeElement, 'transition', '0.5s');
  }

  @HostListener('mouseleave') onmouseout(){
    this.background = 'green';
    this.render.setStyle(this.element.nativeElement, 'transition', '0.5s'); 
  }

}
