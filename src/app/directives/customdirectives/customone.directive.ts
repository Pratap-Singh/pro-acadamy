import { Directive, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCustomone]'
})
export class CustomoneDirective {

  constructor(private element: ElementRef, private render: Renderer2) { }

  ngOnInit(){
    this.render.setStyle(this.element.nativeElement, 'backgroundColor', 'pink');
    this.render.addClass(this.element.nativeElement, 'container');
    this.render.setAttribute(this.element.nativeElement, 'title', 'this is example')
    // this.element.nativeElement.style.backgroundColor = 'green'
  }

}
