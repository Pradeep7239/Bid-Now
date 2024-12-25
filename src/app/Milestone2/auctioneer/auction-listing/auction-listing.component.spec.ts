import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuctionListProductComponent } from './auction-listing.component';

describe('AuctionListingComponent', () => {
  let component: AuctionListProductComponent;
  let fixture: ComponentFixture<AuctionListProductComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuctionListProductComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuctionListProductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
