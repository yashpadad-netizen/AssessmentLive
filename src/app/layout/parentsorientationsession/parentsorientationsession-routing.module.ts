import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ParentsorientationsessionComponent } from './parentsorientationsession.component';

const routes: Routes = [
  {
    path: '',
    component: ParentsorientationsessionComponent
  }
]

@NgModule({
  imports: [
    CommonModule, RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class ParentsorientationsessionRoutingModule { }
