import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ViewMyBillsPageRoutingModule } from './view-my-bills-routing.module';

import { ViewMyBillsPage } from './view-my-bills.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ViewMyBillsPageRoutingModule
  ],
  declarations: [ViewMyBillsPage]
})
export class ViewMyBillsPageModule {}
