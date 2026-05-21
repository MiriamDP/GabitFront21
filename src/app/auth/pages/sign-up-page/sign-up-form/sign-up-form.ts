import { Component, inject, input, output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorMessageInput } from '@shared/components/error-message-input/error-message-input';
import { FormUtils } from '@utils/form-utils';
import { imageValidator } from '@shared/validators/image.validator';
import { RouterLink } from '@angular/router';
import { LucideUser } from '@lucide/angular';

@Component({
  selector: 'sign-up-form',
  imports: [ReactiveFormsModule, ErrorMessageInput, RouterLink,LucideUser],
  templateUrl: './sign-up-form.html',
  styleUrls: ['./sign-up-form.css','../../../../shared/styles/accesibility.css'],
})
export class SignUpForm {

  private fb = inject(FormBuilder);
  formUtils = FormUtils;
  previewUrl = signal('');
  submitForm = output<FormGroup>();
  isLoading = input.required();
  showPassword = signal(false);
  showPasswordConfirm = signal(false);

  signUpForm: FormGroup = this.fb.group({
    username: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.pattern(this.formUtils.emailPattern)]],
    photo: [null, [imageValidator()]],
    password: ['', [Validators.required, Validators.pattern(this.formUtils.passwordPattern)]],
    password_confirmation: ['', [Validators.required]],
    acceptedPrivacy:[false,[Validators.required]]
  }, {
    validators: [this.formUtils.isFieldOneEqualTwo('password', 'password_confirmation')]
  });

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const control = this.signUpForm.get('photo');

    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      control?.setValue(file);
      this.previewUrl.set(URL.createObjectURL(file));
    } else {
      control?.setValue(null);
    }
    control?.markAsDirty();
    control?.markAsTouched();
    control?.updateValueAndValidity();
  }

  clearPhoto(fileInput: HTMLInputElement) {
    // Limpia el input file y el control del formulario
    fileInput.value = '';
    const control = this.signUpForm.get('photo');
    control?.setValue(null);
    control?.markAsTouched();
    control?.updateValueAndValidity();
    this.previewUrl.set('');
  }

  togglePassword(confirm: boolean=false) {
    if(confirm){
      this.showPasswordConfirm.set(!this.showPasswordConfirm());
    }else{
      this.showPassword.set(!this.showPassword());
    }
  }

  onSubmit() {
    this.signUpForm.markAllAsTouched();
    if (this.signUpForm.valid) {
      this.submitForm.emit(this.signUpForm);
    }
  }

}