import { Component, inject } from '@angular/core';
import { Auth } from '../../../core/services/auth';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginRequest } from '../../../shared/interfaces/login-request';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {

  private authService =inject(Auth);
  private fb =inject(FormBuilder);
  private router = inject(Router);

  loginForm = this.fb.group({
    username: ['string',[Validators.required]],
    password: ['string',[Validators.required]]
  });

  login() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value as any)
      .subscribe({next:(response) => {
          this.authService.setToken(response.token);
        this.router.navigate(['/dashboard']);
          // Handle successful login, e.g., store token, redirect, etc.
          console.log('Login successful:', response);
        },
        error: (error) => {
          // Handle login error
          alert('Login failed. Please check your credentials.');
          console.error('Login failed:', error);
        }
    });
    }
  }


}
