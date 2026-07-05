import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {

  const router =inject(Router);
  const authService = inject(Auth);
  const token = authService.getToken(); // Assuming you have a method to get the token from your Auth service
  if (!token) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};
