import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-mobile',
  templateUrl: './mobile.component.html',
  styleUrls: ['./mobile.component.css']
})
export class MobileComponent implements OnInit {
  mobileForm: FormGroup;
  customShow;
  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.mobileForm = this.fb.group({
      mainData: this.fb.group({
        mobMake: [''],
        mobVarient: [''],
        mobEmail: ['']
      }),
      mobYear: [],
      skilss: this.fb.array([
        ['']
      ])
    })

    // this.mobileForm = new FormGroup({
    //   mainData: new FormGroup({
    //     mobMake: new FormControl(null, Validators.required, this.checkMake),
    //     mobVarient: new FormControl(null, this.checkValue),
    //     mobEmail: new FormControl(null, [Validators.required, Validators.email])
    //   }),    
    //   mobYear: new FormControl(null),
    //   skilss: new FormArray([
    //     new FormControl(null, Validators.required)
    //   ])
    // });


    // this.mobileForm.get('mainData.mobMake').valueChanges.subscribe((val) => {
    //   console.log(val)
    // })

    this.mobileForm.statusChanges.subscribe((val) => {
      this.customShow = val;
      console.log(val)
    })
  }



  checkMake(control: FormControl): Promise<any> | Observable<any>{
    const response = new Promise((resolve, reject) => {
      // setTimeout(() => {
        if(control.value === 'java'){
          resolve({nameValidatr: true})
        }
        else{
          resolve(null)
        }
      // }, 5000)
    });
    return response;
  }

  checkValue(control: FormControl){
    if(control.value == 'vig'){
      return{checking: true}
    }
    return null;
  }

  onSubmit(){
    console.log(this.mobileForm)
  }

  addSkill(){
    (<FormArray>this.mobileForm.get('skilss')).push(new FormControl(null, Validators.required))
  }

}
