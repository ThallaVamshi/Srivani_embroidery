import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShippingDelivery } from './shipping-delivery';

describe('ShippingDelivery', () => {
  let component: ShippingDelivery;
  let fixture: ComponentFixture<ShippingDelivery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShippingDelivery],
    }).compileComponents();

    fixture = TestBed.createComponent(ShippingDelivery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
