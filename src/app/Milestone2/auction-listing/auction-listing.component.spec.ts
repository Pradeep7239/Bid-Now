import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuctionListingComponent } from './auction-listing.component';

describe('AuctionListingComponent', () => {
  let component: AuctionListingComponent;
  let fixture: ComponentFixture<AuctionListingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuctionListingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuctionListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
