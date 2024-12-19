import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgotpassword.component.html',
  standalone: true,
  styleUrls: ['./forgotpassword.component.css'],
  imports: [CommonModule, FormsModule, RouterModule],
})
export class ForgotPasswordComponent {
  email = '';
  feedbackMessage = '';

  onSubmit(recoveryForm: NgForm) {
    if (recoveryForm.valid) {
      console.log('Password recovery initiated for:', this.email);
      this.feedbackMessage = 'A password reset link has been sent to your email.';
      recoveryForm.resetForm();
    } else {
      console.error('Invalid email. Please fill out the field correctly.');
    }
  }
}
