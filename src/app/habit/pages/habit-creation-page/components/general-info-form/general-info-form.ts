import { Component, inject, Input, output } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HabitService } from 'src/app/habit/services/habit-service';
import { ErrorMessageInput } from "@shared/components/error-message-input/error-message-input";
import { LoadSpinner } from "@shared/components/load-spinner/load-spinner";
import { of, tap } from 'rxjs';
import { LucideArrowRight, LucideDynamicIcon, LucideCheck } from '@lucide/angular';

@Component({
  selector: 'general-info-form',
  imports: [ReactiveFormsModule, ErrorMessageInput, LoadSpinner, LucideArrowRight, LucideDynamicIcon, LucideCheck],
  templateUrl: './general-info-form.html',
  styleUrls: ['./general-info-form.css','../../../../../shared/styles/forms.css'],
})

export class GeneralInfoForm {
  private habitSvc=inject(HabitService);
  @Input({required: true}) availableColors!:string[];
  @Input({required: true}) generalInfoForm!: FormGroup;
  submit=output<boolean>()

categoriesResource=rxResource({
  stream:()=>{
    if(this.habitSvc.categoriesCache().length===0){
      return this.habitSvc.getCategories().pipe(
        tap(cats => console.log('CATEGORIES FROM API:', cats))
      );
    }else{
      console.log('CATEGORIES FROM CACHE:', this.habitSvc.categoriesCache());
      return of(this.habitSvc.categoriesCache());
    }
  }
});

  onSubmit(){
    this.generalInfoForm.markAllAsTouched();
    if(this.generalInfoForm.valid){
      this.submit.emit(true);
    }
  }
}