import { Component, inject, output, signal } from '@angular/core';
import { SignUpForm } from "./sign-up-form/sign-up-form";
import { AuthService } from '@auth/services/auth-service';
import { FormGroup } from '@angular/forms';
import { SignUpRequest } from '@auth/interfaces/sign-up-request';
import { fileToBase64 } from '@utils/file-convert-utils';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ERROR_MESSAGES } from '@utils/errorMessageBackendTranslator';

@Component({
  selector: 'app-sign-up-page',
  imports: [SignUpForm],
  templateUrl: './sign-up-page.html',
  styleUrl: './sign-up-page.css',
})
export class SignUpPage {

  private authSvc=inject(AuthService);
  private router=inject(Router);
  submitForm=signal<FormGroup|null>(null);
  errorMessage=signal('');
  isLoading=signal(false);

  async onSignUp(form: FormGroup)
  {
    this.isLoading.set(true);
    let signUpRequest: SignUpRequest=form.value;

    //convertimos a base64 la imagen si la hay y viene como File
    if(signUpRequest.photo instanceof File){
      signUpRequest.photo=await fileToBase64(signUpRequest.photo as File);
    }

    this.authSvc.signUp(signUpRequest).subscribe((resp)=>{
      if(typeof resp!=='string'){
        this.errorMessage.set('');
        this.router.navigateByUrl('/my-gabit/dashboard');
        return
      }
      this.errorMessage.set(ERROR_MESSAGES[resp]??'Ha ocurrido un error inesperado.');
      setTimeout(()=>{
        this.errorMessage.set('');
        this.isLoading.set(false);
      },5000);
    });

  }

}
