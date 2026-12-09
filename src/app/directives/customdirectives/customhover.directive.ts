import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCustomhover]'
})
export class CustomhoverDirective implements OnInit {
  @Input() defaultColor = 'yellow';
  @Input() secondColor = ''

  constructor(private element: ElementRef, private render: Renderer2) { }

  ngOnInit(){
    this.background = this.defaultColor;
  }

  @HostBinding('style.backgroundColor') background: string = this.defaultColor;

  @HostListener('mouseenter') mousehover(){
    this.background = this.secondColor
    this.render.setStyle(this.element.nativeElement, 'transition', '0.5s');
  }

  @HostListener('mouseleave') mouseout(){
    this.background = this.defaultColor
    this.render.setStyle(this.element.nativeElement, 'transition', '0.5s');
  }

}
