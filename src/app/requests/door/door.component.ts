import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Post } from 'src/app/request/Posts';
import { ReqServiceService } from 'src/app/request/req-service.service';

@Component({
  selector: 'app-door',
  templateUrl: './door.component.html',
  styleUrls: ['./door.component.css']
})
export class DoorComponent implements OnInit {
  objData;
  postData: Post[] = []

  constructor(private service: ReqServiceService, private sub: Subscription) { }

  ngOnInit(): void {
    this.getData()
    // this.objData = {
    //   RTR: {
    //     desc: 'Duke 15cr',
    //     pName: 'Mountine Duke',
    //     price: 30000
    //   },
    //   JTP: {
    //     desc: 'Appache 150',
    //     pName: 'TVS Motors',
    //     price: 80000
    //   },
    //   STP: {
    //     desc: 'Vespa',
    //     pName: 'Bajaj',
    //     price: 60000
    //   }
    // }
    console.log(this.objData);

    const products = [];
    for(let key in this.objData){
      products.push({...this.objData[key], id: key})
    }
    console.log(products)
  }

  getData(){
    this.sub = this.service.getMyData().subscribe((res) => {
      console.log(res);
      this.postData = res
    })
  }

}
