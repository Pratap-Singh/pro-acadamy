import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-flower',
  templateUrl: './flower.component.html',
  styleUrls: ['./flower.component.css']
})
export class FlowerComponent implements OnInit {
  flowerForm: FormGroup;

  constructor() { }

  ngOnInit(): void {
    this.flowerForm = new FormGroup({
      name: new FormControl('', Validators.required),
      city: new FormControl('', [Validators.required, this.validCity])  
    })
  }

  validCity(control: FormControl){
    if(control.value == 'Hyd'){
      return{cityCheck: true}
    }
    return null;
  }

  Submit(){
    console.log(this.flowerForm);
    if(this.flowerForm.status === 'VALID'){
      alert('data subbmited successfully');
    }
    return null;
  }

}
