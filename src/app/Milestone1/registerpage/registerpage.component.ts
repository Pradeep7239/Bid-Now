import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registerpage',
  standalone: true,
  templateUrl: './registerpage.component.html',
  styleUrls: ['./registerpage.component.css'],
  imports: [CommonModule, ReactiveFormsModule],
})
export class RegisterpageComponent implements OnInit {
  constructor(private router:Router) {}

  ngOnInit(): void {}

  registerForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    username: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&])[A-Za-z\\d!@#$%^&]{8,}$'
      ),
    ]),
    
    signup: new FormControl('', [Validators.required]),
  });

  registerSubmited() {
    if (this.registerForm.valid) {
      this.router.navigate(['/home']);
      this.registerForm.reset(); // Reset the form after successful submission
    }
  }

  get Name(): FormControl {
    return this.registerForm.get('name') as FormControl;
  }

  get Username(): FormControl {
    return this.registerForm.get('username') as FormControl;
  }

  get Email(): FormControl {
    return this.registerForm.get('email') as FormControl;
  }

  get Password(): FormControl {
    return this.registerForm.get('password') as FormControl;
  }

  get SignUp(): FormControl {
    return this.registerForm.get('signup') as FormControl;
  }
}
