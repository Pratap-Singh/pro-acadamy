import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
 
  emps = [
    {id: 1, name: 'One'},
    {id: 2, name: 'Two'},
    {id: 3, name: 'Three'}
  ]

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  goToService(val: any){
    this.router.navigate(['contact/partrow', val])
  }

  myText(){

  }

}
