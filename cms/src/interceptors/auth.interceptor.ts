import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, finalize, throwError } from 'rxjs';
import { route } from '../app/app.routes';
import { AuthService } from '../services/auth.service';
import { LoaderService } from '../services/loader.service';

const ENDPOINT_EXCEPTIONS = [];

export const authErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const loaderService = inject(LoaderService);

  loaderService.showLoader();

  return next(req)
    .pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          authService.logout();
          router.navigate([route.Login]);
        }

        return throwError(() => error);
      }),
      finalize(() => {
        loaderService.hideLoader();
      })
    );
};
