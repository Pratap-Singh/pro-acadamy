import { HttpClient, HttpHandler } from '@angular/common/http';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { of, Subscription } from 'rxjs';
import { Post } from 'src/app/request/Posts';
import { ReqServiceService } from 'src/app/request/req-service.service';

import { DoorComponent } from './door.component';

const postList = [{
  postId: 1,
  name: 'Pramodh',
  id: 101,
  email: 'prom@gmail',
  body: 'contrnt data'
},
{
  postId: 2,
  name: 'Korty',
  id: 1012,
  email: 'prom@gmail',
  body: 'contrnt data'
}];

describe('DoorComponent', () => {
  let component: DoorComponent;
  let fixture: ComponentFixture<DoorComponent>;
  let mockList = postList;
  // let posting: Post[];
  let mockPostService:  ReqServiceService;
  let http: HttpClient;  

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoorComponent ],
      providers: [
        HttpClient,
        ReqServiceService,
        HttpHandler,
        Subscription
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoorComponent);
    component = fixture.componentInstance;
    mockPostService = TestBed.get(ReqServiceService);  

    // mockPostService = jasmine.createSpyObj(['getMyData']);
    // component = new DoorComponent(mockPostService);
    // let productSpy = spyOn(ReqServiceService, 'getMyData').and.returnValue(of(posting))
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('should call testing method create', () => {
  //   let productSpy = spyOn(mockPostService, 'getMyData').and.returnValue(of(mockList));
  //   let subSpy = spyOn(mockPostService.getMyData(), 'subscribe');
  //   component.ngOnInit();
  //   tick();
  //   expect(productSpy).toHaveBeenCalledBefore(subSpy);
  //   expect(subSpy).toHaveBeenCalled();
  // });

    // it('should call', fakeAsync(() => {
    //   let productSpy = spyOn(mockPostService, 'getMyData').and.returnValue(of(mockList));
    //   let subSpy = spyOn(mockPostService.getMyData(), 'subscribe');
    //   component.ngOnInit();
    //   tick();
    //   expect(productSpy).toHaveBeenCalledBefore(subSpy);
    //   expect(subSpy).toHaveBeenCalled();
    // }))

  // it('should call post record', () => {
  //   mockPostService.getMyData.and.returnValue(of(true))
  //   component.postData = posting;
  //   component.getData();
  //   expect(component.postData.length).toBe(2)
  // })
});
