import { Component, computed, effect, inject, output } from '@angular/core';
import { rxResource, toObservable } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HabitService } from 'src/app/habit/services/habit-service';
import { ErrorMessageInput } from "@shared/components/error-message-input/error-message-input";
import { LoadSpinner } from "@shared/components/load-spinner/load-spinner";
import { FormUtils } from '@utils/form-utils';
import { inArrayValidator } from '@shared/validators/inArray.validator';
import { tap } from 'rxjs';

@Component({
  selector: 'general-info-form',
  imports: [ReactiveFormsModule, ErrorMessageInput, LoadSpinner],
  templateUrl: './general-info-form.html',
  styleUrl: './general-info-form.css',
})

export class GeneralInfoForm {
  private habitSvc=inject(HabitService);
  formUtils=FormUtils;
  fb=inject(FormBuilder);
  generalInfo=output<{group: FormGroup, label: 'general'}>();

  
  availableColors = [
    '#3B82F6', '#1D4ED8', '#6366F1', '#A855F7',
    '#10B981', '#14B8A6', '#84CC16', '#EC4899',
    '#F97316', '#F59E0B', '#EF4444', '#64748B'
  ];
  
  categoriesResource=rxResource({
    stream:()=>{
      return this.habitSvc.getCategories();
    }
  });
  
  generalInfoForm:FormGroup=this.fb.group({
    name:['',[Validators.required,Validators.minLength(3),Validators.maxLength(50)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
    category: ['', [Validators.required]],
    color: ['#3B82F6', [Validators.required, inArrayValidator(this.availableColors)]],
    isPublic: [false]
  }
);

  onSubmit(){
    this.generalInfoForm.markAllAsTouched();
    if(this.generalInfoForm.valid){
      this.generalInfo.emit({group: this.generalInfoForm,label:'general'});
    }else{
      console.log('algo invalido');
      console.log(this.generalInfoForm.errors);
    }
  }
}
