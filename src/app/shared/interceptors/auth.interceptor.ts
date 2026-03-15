import { inject, Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpHandlerFn } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthService } from '@auth/services/auth-service';


export function authInterceptor(req: HttpRequest<unknown>,next: HttpHandlerFn) 
{

    const authSvc=inject(AuthService);
    const token=authSvc.token();

    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json'
        }
      });
    }
    
  return next(req).pipe(
    catchError(error => {

      if (error.status === 401) {
        console.log('Error 401');
      }

      return throwError(() => error);
    })
  );

}