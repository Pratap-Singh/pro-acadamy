import { Directive, ElementRef, Renderer2, Input } from '@angular/core';

@Directive({
  selector: '[appStyle]'
})
export class StyleDirective {

  constructor(private element: ElementRef, private render: Renderer2) { }

  // @Input() set myStyle(vale: object){
  //   let x = Object.entries(vale);
  //   for(let entry of x){
  //     this.render.setStyle(this.element.nativeElement, entry[0], entry[1])
  //   }
  // }

}
