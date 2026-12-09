import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChargerComponent } from './forms/charger/charger.component';
import { EmployeeComponent } from './forms/employee/employee.component';
import { FlowerComponent } from './forms/flower/flower.component';
import { MobileComponent } from './forms/mobile/mobile.component';
import { DoorComponent } from './requests/door/door.component';
import { ContactComponent } from './routeconcept/contact/contact.component';
import { HomeComponent } from './routeconcept/home/home.component';
import { ServiceComponent } from './routeconcept/service/service.component';

const routes: Routes = [
  {path: '', redirectTo: 'home', pathMatch: 'full'},  
  {path: 'home', component: HomeComponent},
  {path: 'service/:id', component: ServiceComponent},
  {path: 'contact', component: ContactComponent},
  {path: 'contact', children: [
    {path: 'partrow/:id', component: ContactComponent}
  ]},
  {path: 'forms', component: ChargerComponent},
  {path: 'reactive', component: MobileComponent},
  {path: 'flower', component: FlowerComponent},
  {path: 'request', component: DoorComponent},
  {path: 'employee', component: EmployeeComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
