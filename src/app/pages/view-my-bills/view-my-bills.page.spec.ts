import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewMyBillsPage } from './view-my-bills.page';

describe('ViewMyBillsPage', () => {
  let component: ViewMyBillsPage;
  let fixture: ComponentFixture<ViewMyBillsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewMyBillsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
