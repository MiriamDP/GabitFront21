import { Component, effect, inject, input, output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '@auth/interfaces/user';
import { ErrorMessageInput } from '@shared/components/error-message-input/error-message-input';
import { imageValidator } from '@shared/validators/image.validator';
import { FormUtils } from '@utils/form-utils';

@Component({
  selector: 'app-edit-user-form',
  imports: [ErrorMessageInput,ReactiveFormsModule],
  templateUrl: './edit-user-form.html',
  styleUrl: './edit-user-form.css',
})
export class EditUserForm {
  private fb = inject(FormBuilder);
  formUtils = FormUtils; //se inyecta la libreria de utilidades para los formularios
  previewUrl=signal('');
  submitForm=output<FormGroup>(); //señal para emitir
  isLoading=input.required();
  user=input.required<User|null>();
  reset=input.required<boolean>();
  userEffect=effect(()=>{
    this.editUserForm.patchValue({
      username: this.user()?.username,
      email: this.user()?.email,
    })
  })
  resetEffect=effect(()=>{
    this.reset();

    const user = this.user();
    if (!user) return;

    this.editUserForm.reset({
      username: user.username,
      email: user.email,
      photo: null
    });
    this.editUserForm.get('photo')?.setValue(null);

    this.previewUrl.set('');
  })
  
  editUserForm: FormGroup = this.fb.group({
    username: [''], //validacion asincrona que indique que ya esta cogido o no el username
    email: ['', [Validators.pattern(this.formUtils.emailPattern)]],
    photo: [null,[imageValidator()]],
  })

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const control =this.editUserForm.get('photo');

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
    console.log('Click boton')
    this.editUserForm.markAllAsTouched();

    if (this.editUserForm.valid) {
      this.submitForm.emit(this.editUserForm);
    }

    return;
  }
}
