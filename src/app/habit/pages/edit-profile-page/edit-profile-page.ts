import { Component, inject, signal } from '@angular/core';
import {FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '@auth/services/auth-service';
import { EditUserForm } from "./components/edit-user-form/edit-user-form";
import { SignUpRequest } from '@auth/interfaces/sign-up-request';
import { fileToBase64 } from '@utils/file-convert-utils';
import { Router } from '@angular/router';
import { UserProfileService } from '../../services/user-profile-service';
import { ModalDeleteConfirmation } from '@shared/components/modal-delete-confirmation/modal-delete-confirmation';
import { MessageResult } from '@shared/components/message-result/message-result';

@Component({
  selector: 'app-edit-profile-page',
  imports: [ReactiveFormsModule, EditUserForm, ModalDeleteConfirmation,MessageResult],
  templateUrl: './edit-profile-page.html',
  styleUrls: ['./edit-profile-page.css','../../../shared/styles/accesibility.css'],
})
export class EditProfilePage {
  private authSvc=inject(AuthService);
  private router=inject(Router);
  private userProfileSvc=inject(UserProfileService);
  submitForm=signal<FormGroup|null>(null);
  errorMessage=signal('');
  isLoading=signal(false);
  user=this.authSvc.user;
  submitMessage=signal('');
  resetForm=signal(false);
  showModal=signal(false);

  async onSignUp(form: FormGroup)
  {
    this.isLoading.set(true);
    let userRequest=await this.userProfileSvc.updateValidate(form);
    console.log('Userrequets: ',userRequest);

    this.authSvc.updateUser(userRequest, userRequest.idUser).subscribe({
      next: (resp) => {
        this.isLoading.set(false);
        this.submitMessage.set(resp.message);
        this.resetForm.set(true);
        setTimeout(()=>{
          this.resetForm.set(false);
          this.submitMessage.set('');
        },5000);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.submitMessage.set(err.message);
        setTimeout(()=>{
          this.resetForm.set(false);
          this.submitMessage.set('');
        },5000);
        return err;
      }
    });

  }

  showDeleteModal(){
    this.showModal.set(true);
  }

  closeModal(show: boolean){
    this.showModal.set(show);
  }

  deleteAccount(){
    this.authSvc.deleteUser().subscribe({
      next:()=>{
        this.router.navigateByUrl('/');
      },
      error:(err)=>{
        this.submitMessage.set('Ha ocurrido un error al borrar tu cuenta. Intentalo de nuevo');
        setTimeout(()=>{
          this.submitMessage.set('');
        },5000)
      }
    })
  }

}
