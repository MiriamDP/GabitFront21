import { Component, inject, Input, output } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HabitService } from 'src/app/habit/services/habit-service';
import { ErrorMessageInput } from "@shared/components/error-message-input/error-message-input";
import { LoadSpinner } from "@shared/components/load-spinner/load-spinner";

@Component({
  selector: 'general-info-form',
  imports: [ReactiveFormsModule, ErrorMessageInput, LoadSpinner],
  templateUrl: './general-info-form.html',
  styleUrl: './general-info-form.css',
})

export class GeneralInfoForm {
  private habitSvc=inject(HabitService);
  @Input({required: true}) availableColors!:string[];
  @Input({required: true}) generalInfoForm!: FormGroup;
  submit=output<boolean>()

  
  categoriesResource=rxResource({
    stream:()=>{
      return this.habitSvc.getCategories();
    }
  });

  onSubmit(){
    this.generalInfoForm.markAllAsTouched();
    if(this.generalInfoForm.valid){
      this.submit.emit(true);
    }
  }
}
