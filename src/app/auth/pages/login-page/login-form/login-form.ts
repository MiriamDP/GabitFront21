import { Component, inject, input, OnChanges, output, signal, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@utils/form-utils';
import { ErrorMessageInput } from "../../../../shared/components/error-message-input/error-message-input";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'login-form',
  imports: [ReactiveFormsModule, ErrorMessageInput, RouterLink],
  templateUrl: './login-form.html',
  styleUrls: ['./login-form.css','../../../../shared/styles/accesibility.css'],
})
export class LoginForm implements OnChanges {
  private fb = inject(FormBuilder);

  resetPassword = input<boolean>();
  isLoading = input.required();
  formUtils = FormUtils;
  showPassword = signal(false);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.pattern(this.formUtils.emailPattern)]],
    password: ['', [Validators.required]]
  });

  submitForm = output<FormGroup>();

  ngOnChanges(changes: SimpleChanges): void {
    if (this.resetPassword()) {
      this.loginForm.get('password')?.reset();
    }
  }

  togglePassword() {
    this.showPassword.set(!this.showPassword());
  }

  onSubmit() {
    this.loginForm.markAllAsTouched();
    if (this.loginForm.valid) {
      this.submitForm.emit(this.loginForm);
    }
  }
}