import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ManageAmenityPageRoutingModule } from './manage-amenity-routing.module';

import { ManageAmenityPage } from './manage-amenity.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ManageAmenityPageRoutingModule
  ],
  declarations: [ManageAmenityPage]
})
export class ManageAmenityPageModule {}
