import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ManageNoticePageRoutingModule } from './manage-notice-routing.module';

import { ManageNoticePage } from './manage-notice.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ManageNoticePageRoutingModule
  ],
  declarations: [ManageNoticePage]
})
export class ManageNoticePageModule {}
