import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { LandingpageComponent } from './Milestone1/landingpage/landingpage.component';
import { RegisterpageComponent } from './Milestone1/registerpage/registerpage.component';
import { LoginComponent } from './Milestone1/login/login.component';
import { ForgotPasswordComponent } from './Milestone1/forgotpassword/forgotpassword.component';
import { ListProductComponent } from './Milestone2/list-product/list-product.component';
import { AuctionListProductComponent } from './Milestone2/auction-listing/auction-listing.component';
import { HomepageComponent } from './Milestone2/homepage/homepage.component';
import { ListingPreviewComponent } from './Milestone2/listing-preview/listing-preview.component';

export const routes: Routes = [
  { path: '', component: LandingpageComponent },
  { path: 'register', component: RegisterpageComponent },
  { path: 'login', component: LoginComponent },
  { path: 'password-recovery', component: ForgotPasswordComponent },
  { path: 'list-product', component: ListProductComponent }, // ListProduct route
  { path: 'home', component: HomepageComponent },
  { path: 'product-preview', component: ListingPreviewComponent }, // ListingPreview route
  { path: 'auction-listing', component: AuctionListProductComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
