import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageNoticePage } from './manage-notice.page';

describe('ManageNoticePage', () => {
  let component: ManageNoticePage;
  let fixture: ComponentFixture<ManageNoticePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageNoticePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
