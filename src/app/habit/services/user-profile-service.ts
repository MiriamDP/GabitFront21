import { inject, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { UserRequest } from '@auth/interfaces/user-request';
import { AuthService } from '@auth/services/auth-service';
import { fileToBase64 } from '@utils/file-convert-utils';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserProfileService {
  private authSvc=inject(AuthService);

  async updateValidate(newData: FormGroup) {
    let newUser:UserRequest=newData.value;
    if(newData.value.username===''){
      newUser.username=this.authSvc.user()?.username!;
    }
    if(newData.value.email===''){
      newUser.email=this.authSvc.user()?.email!;
    }
    if(newData.value.photo instanceof File){
      newData.value.photo=await fileToBase64(newData.value.photo as File);
    }

    if(newData.value.photo===null){
      newUser.photo=this.authSvc.user()?.photo!;
    }
    if(newData.value.photo===''){
      newUser.photo=null;
    }

    newUser.idUser=this.authSvc.user()?.idUser!;
    return newUser;

  }
}
