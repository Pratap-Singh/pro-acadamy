import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {
  // employees = [];
  shows = ['lina', 'frtyu']
   employees: any[] = [
    {name: 'Rajesh', city: 'Hyderabad', phone: 9089},
      {name: 'Mahaveer', city: 'Pune', phone: 896777}
];
  constructor() { }

  ngOnInit(): void {
    this.getEmployees();
  }

  getEmployees(){
    this.employees = [
      {name: 'Rajesh', city: 'Hyderabad', phone: 9089},
      {name: 'Mahaveer', city: 'Pune', phone: 896777}
    ]
  }

}
