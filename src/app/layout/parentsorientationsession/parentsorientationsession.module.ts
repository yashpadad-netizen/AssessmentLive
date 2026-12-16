import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ParentsorientationsessionComponent } from './parentsorientationsession.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ParentsorientationsessionRoutingModule } from './parentsorientationsession-routing.module';

@NgModule({
  declarations: [
    ParentsorientationsessionComponent
  ],
  imports: [
    CommonModule, ParentsorientationsessionRoutingModule, FormsModule, ReactiveFormsModule
  ]
})
export class ParentsorientationsessionModule { }
