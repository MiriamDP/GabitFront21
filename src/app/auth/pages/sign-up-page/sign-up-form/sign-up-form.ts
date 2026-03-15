import { Component, inject, input, output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorMessageInput } from '@shared/components/error-message-input/error-message-input';
import { FormUtils } from '@utils/form-utils';
import { ErrorMessagePhoto } from "@shared/components/error-message-photo/error-message-photo";
import { imageValidator } from '@shared/validators/image.validator';

@Component({
  selector: 'sign-up-form',
  imports: [ReactiveFormsModule, ErrorMessageInput],
  templateUrl: './sign-up-form.html',
  styleUrl: './sign-up-form.css',
})
export class SignUpForm {

  private fb = inject(FormBuilder);
  formUtils = FormUtils; //se inyecta la libreria de utilidades para los formularios
  previewUrl=signal('');
  submitForm=output<FormGroup>(); //señal para emitir
  isLoading=input.required();
  
  signUpForm: FormGroup = this.fb.group({
    username: ['', [Validators.required]], //validacion asincrona que indique que ya esta cogido o no el username
    email: ['', [Validators.required, Validators.pattern(this.formUtils.emailPattern)]],
    photo: [null,[imageValidator()]],
    password: ['', [Validators.required, Validators.pattern(this.formUtils.passwordPattern)]],
    password_confirmation: ['', [Validators.required]]
  }, { //para confirmar de password la validacion esta a nivel de formulario
    validators: [this.formUtils.isFieldOneEqualTwo('password','password_confirmation')]
  })

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const control =this.signUpForm.get('photo');

    if (input.files && input.files.length > 0) {
      const file=input.files[0];
      control?.setValue(file);
      this.previewUrl.set(URL.createObjectURL(file))
    } else {
    // cuando se limpia el input
      control?.setValue(null);
    }
      control?.markAsDirty();
      control?.markAsTouched();
      control?.updateValueAndValidity();
  
  }

  onSubmit() {
    this.signUpForm.markAllAsTouched();

    if (this.signUpForm.valid) {
      this.submitForm.emit(this.signUpForm);
    }

    return;
  }

}
