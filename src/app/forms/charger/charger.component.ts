import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-charger',
  templateUrl: './charger.component.html',
  styleUrls: ['./charger.component.css']
})
export class ChargerComponent implements OnInit {
 
  carMake = '';
  carVarient = '';
  carYear = '';
  // @ViewChild('myOwn') chrgForm: NgForm;
  @ViewChild('myOwn')
  chargerForm!: NgForm;

  constructor() { }

  ngOnInit(): void {
  }

  onSubmit(){
    console.log(this.chargerForm)
  }

  setting(){
    console.log(this.chargerForm);
    this.chargerForm.form.patchValue({
      personalDetails: {
        make: 'RTR',
        varient: 'VTY'
      }
    })
  }

}
