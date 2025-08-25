import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ManageNoticePage } from './manage-notice.page';

const routes: Routes = [
  {
    path: '',
    component: ManageNoticePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ManageNoticePageRoutingModule {}
