import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageAmenityPage } from './manage-amenity.page';

describe('ManageAmenityPage', () => {
  let component: ManageAmenityPage;
  let fixture: ComponentFixture<ManageAmenityPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageAmenityPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
