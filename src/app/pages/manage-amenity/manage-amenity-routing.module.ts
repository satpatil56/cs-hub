import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ManageAmenityPage } from './manage-amenity.page';

const routes: Routes = [
  {
    path: '',
    component: ManageAmenityPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ManageAmenityPageRoutingModule {}
