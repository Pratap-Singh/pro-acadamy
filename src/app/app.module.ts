import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CustomoneDirective } from './directives/customdirectives/customone.directive';
import { HoverDirective } from './directives/customdirectives/hover.directive';
import { BetterhighlightDirective } from './directives/customdirectives/betterhighlight.directive';
import { CustomhoverDirective } from './directives/customdirectives/customhover.directive';
import { ClassDirective } from './directives/customdirectives/class.directive';
import { ConditionalDirective } from './directives/customdirectives/conditional.directive';
import { StyleDirective } from './directives/customdirectives/style.directive';
import { HomeComponent } from './routeconcept/home/home.component';
import { ServiceComponent } from './routeconcept/service/service.component';
import { ContactComponent } from './routeconcept/contact/contact.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ChargerComponent } from './forms/charger/charger.component';
import { MobileComponent } from './forms/mobile/mobile.component';
import { FlowerComponent } from './forms/flower/flower.component';
import { DoorComponent } from './requests/door/door.component';
import { HttpClientModule } from  '@angular/common/http';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    AppComponent,
    CustomoneDirective,
    HoverDirective,
    BetterhighlightDirective,
    CustomhoverDirective,
    ClassDirective,
    ConditionalDirective,
    StyleDirective,
    HomeComponent,
    ServiceComponent,
    ContactComponent,
    ChargerComponent,
    MobileComponent,
    FlowerComponent,
    DoorComponent
  ],
  imports: [
    CommonModule,
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
