import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgForm } from '@angular/forms';
import {RouterModule} from '@angular/router'
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone:true,
  styleUrls: ['./login.component.css'],
  imports: [CommonModule, FormsModule,RouterModule]
})
export class LoginComponent {
  user = {
    email: '',
    password: ''
  };

  onSubmit(loginForm:NgForm) {
    if (loginForm.valid) {
      console.log('Login successful:', this.user);

      loginForm.resetForm();
    } else {
      console.error('Form is invalid. Please fill all required fields correctly.');
    }
  }
}
