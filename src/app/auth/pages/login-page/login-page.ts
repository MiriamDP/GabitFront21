import { Component, inject, signal } from '@angular/core';
import { LoginForm } from "./login-form/login-form";
import { FormGroup } from '@angular/forms';
import { AuthService } from '@auth/services/auth-service';
import { LoginRequest } from '@auth/interfaces/login-request';
import { User } from '@auth/interfaces/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [LoginForm],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  
  private authSvc=inject(AuthService);
  private router=inject(Router);

  submitForm=signal<FormGroup|null>(null);

  errorMessage=signal('');

  resetPassword=signal<boolean>(false);
  isLoading=signal(false);

  onLogin(form: FormGroup)
  {
    this.isLoading.set(true);
    const loginRequest: LoginRequest=form.value; //desestructuramos los valores del formGroup
    this.authSvc.login(loginRequest).subscribe((isAuthenticated)=>{
      
      if(isAuthenticated){
        this.errorMessage.set('');
        console.log('Login correcto');
        this.router.navigateByUrl('/my-gabit/dashboard');
        return;
      }
      
      this.errorMessage.set('Email o contraseña no validos');
      this.resetPassword.set(true);
      setTimeout(()=>{
        this.errorMessage.set('');
        this.isLoading.set(false);
      },5000);
    });
  }
}
