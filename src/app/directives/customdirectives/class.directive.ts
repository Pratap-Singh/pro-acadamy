import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appClass]'
})
export class ClassDirective {

  constructor(private element: ElementRef, private render: Renderer2) { }

  @Input() set display(value: object){
    let entries = Object.entries(value)
    for(let entry of entries){
      if(entry[1]){
        this.render.addClass(this.element.nativeElement, entry[0])
      }
    }
  }

}
