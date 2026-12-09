import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'proacadamy';
  
  datas = [
    {name: 'photo1', rank: 4},
    {name: 'photo2', rank: 6},
    {name: 'photo3', rank: 7}
  ];
  myCont = this.conter();

  ngOnInit(){
  }

  conter(){
    let x = [...this.datas];
    return x.sort((fi, se) => se.rank - fi.rank)[0]
  }

  


}
