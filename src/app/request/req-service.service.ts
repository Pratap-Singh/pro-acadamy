import { HttpClient } from  '@angular/common/http';
import { Injectable } from '@angular/core';
import { Post } from './Posts';

@Injectable({
  providedIn: 'root'
})
export class ReqServiceService {

  constructor(private http: HttpClient) { }

  getMyData(){
    return this.http.get<Post[]>('https://jsonplaceholder.typicode.com/posts/1/comments')
  }
}
