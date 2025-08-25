import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ViewMyBillsPage } from './view-my-bills.page';

const routes: Routes = [
  {
    path: '',
    component: ViewMyBillsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ViewMyBillsPageRoutingModule {}
