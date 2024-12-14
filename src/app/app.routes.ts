import { Routes } from '@angular/router';
import { LandingpageComponent } from './Pages/landingpage/landingpage.component';
import { RegisterpageComponent } from './Pages/registerpage/registerpage.component';
import { LoginComponent } from './Pages/login/login.component';

export const routes: Routes = [
  { path: '', component: LandingpageComponent },
  { path: 'register', component: RegisterpageComponent }, 
  { path: 'login', component: LoginComponent },
];
