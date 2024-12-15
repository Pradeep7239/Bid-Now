import { RouterModule , Routes } from '@angular/router';
import {NgModule} from '@angular/core';


import { LandingpageComponent } from './Pages/landingpage/landingpage.component';
import { RegisterpageComponent } from './Pages/registerpage/registerpage.component';
import { LoginpageComponent } from './Pages/loginpage/loginpage.component';


export const routes: Routes = [
  { path: '', component: LandingpageComponent },
  { path: 'register', component: RegisterpageComponent }, 
  {path:'login',component:LoginpageComponent},
];

@NgModule({
  imports:[RouterModule.forRoot(routes)],
  exports:[RouterModule],
})
export class AppRoutingModule{ }
