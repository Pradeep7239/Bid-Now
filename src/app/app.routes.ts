import { RouterModule , Routes } from '@angular/router';
import {NgModule} from '@angular/core';


import { LandingpageComponent } from './Pages/landingpage/landingpage.component';
import { RegisterpageComponent } from './Pages/registerpage/registerpage.component';
import { LoginComponent } from './Pages/login/login.component';
import { ForgotPasswordComponent } from './Pages/forgotpassword/forgotpassword.component';

export const routes: Routes = [
  { path: '', component: LandingpageComponent },
  { path: 'register', component: RegisterpageComponent },
  {path:'login',component:LoginComponent},
  {path: 'password-recovery', component:ForgotPasswordComponent}
];

@NgModule({
  imports:[RouterModule.forRoot(routes)],
  exports:[RouterModule],
})
export class AppRoutingModule{ }
