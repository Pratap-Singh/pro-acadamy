import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-service',
  templateUrl: './service.component.html',
  styleUrls: ['./service.component.css']
})
export class ServiceComponent implements OnInit {
  table: string = 'FirstData';
  editPart: boolean = false;
  servId: any;

  constructor(private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe((val) => {
      // this.editPart = Boolean(val);
      // console.log(this.editPart)
      this.servId = val.get('id')
    })

    this.route.queryParamMap.subscribe((val) => {
      this.editPart = Boolean(val.get('name'))
    })
  }

  myText(){
    this.router.navigate(['service', this.servId], {queryParams: {name: this.table}})
  }

  update(){
    this.router.navigate(['service', this.servId])
  }

}
