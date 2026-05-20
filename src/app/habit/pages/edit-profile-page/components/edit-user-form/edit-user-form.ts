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
  styleUrls: ['./edit-user-form.css','../../../../../shared/styles/accesibility.css'],
})
export class EditUserForm {
  private fb = inject(FormBuilder);
  formUtils = FormUtils; 
  previewUrl=signal('');
  submitForm=output<FormGroup>();
  isLoading=input.required();
  user=input.required<User|null>();
  reset=input.required<boolean>();
  photoDeleted=signal(false);
  deleteActualPhoto=output<boolean>();

  userEffect=effect(()=>{
    this.editUserForm.patchValue({
      username: this.user()?.username,
      email: this.user()?.email,
    });

    this.previewUrl.set(this.user()?.photo??'');
  });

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

    this.previewUrl.set(user.photo??'');
    
  })
  
  editUserForm: FormGroup = this.fb.group({
    username: [''],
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

  deletePhoto(){
    this.editUserForm.get('photo')?.setValue('');
    this.editUserForm.get('photo')?.markAsDirty();
    this.editUserForm.get('photo')?.markAsTouched();
    this.editUserForm.get('photo')?.updateValueAndValidity();
    this.previewUrl.set('');
    this.photoDeleted.set(true);
  }
  resetPhoto(){
    this.editUserForm.get('photo')?.setValue(null);
    this.editUserForm.get('photo')?.markAsDirty();
    this.editUserForm.get('photo')?.markAsTouched();
    this.editUserForm.get('photo')?.updateValueAndValidity();
    this.previewUrl.set(this.user()?.photo??'');

    this.photoDeleted.set(false);
  }

  onSubmit() {
    this.editUserForm.markAllAsTouched();

    console.log(this.editUserForm.value)

    if (this.editUserForm.valid) {
      this.submitForm.emit(this.editUserForm);
      if(this.photoDeleted()){
        this.deleteActualPhoto.emit(true);
      }
    }

    return;
  }
}
