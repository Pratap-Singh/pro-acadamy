import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appConditional]'
})
export class ConditionalDirective {

  constructor(private element: ElementRef, private render: Renderer2) { }

  @Input() set appConditional(condition: boolean){
      if(condition){
        this.render.addClass(this.element.nativeElement, 'field')
      }
  }

}
