import { Component, inject, input, OnChanges, output, signal, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@utils/form-utils';
import { ErrorMessageInput } from "../../../../shared/components/error-message-input/error-message-input";

@Component({
  selector: 'login-form',
  imports: [ReactiveFormsModule, ErrorMessageInput],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginForm implements OnChanges {
  
  resetPassword=input<boolean>();
  isLoading=input.required();
  
  private fb = inject(FormBuilder);
  formUtils = FormUtils; //se inyecta la libreria de utilidades para los formularios
  
  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.pattern(this.formUtils.emailPattern)]],
    password: ['', [Validators.required]]
  })
  
  submitForm=output<FormGroup>(); //señal para emitir

  ngOnChanges(changes: SimpleChanges): void {
    if(this.resetPassword()){
      this.loginForm.get('password')?.reset();
    }
  }

  onSubmit() {
    this.loginForm.markAllAsTouched();

    if (this.loginForm.valid) {
      this.submitForm.emit(this.loginForm);
    }

    return;
  }
}
