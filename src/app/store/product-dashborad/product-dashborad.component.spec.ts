import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDashboradComponent } from './product-dashborad.component';

describe('ProductDashboradComponent', () => {
  let component: ProductDashboradComponent;
  let fixture: ComponentFixture<ProductDashboradComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductDashboradComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDashboradComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
