import { Component, inject, signal } from '@angular/core';
import { FormSteps } from '@shared/components/form-steps/form-steps';
import { RouterLink } from "@angular/router";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GeneralInfoForm } from './components/general-info-form/general-info-form';
import { HabitService } from '../../services/habit-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { inArrayValidator } from '@shared/validators/inArray.validator';

@Component({
  selector: 'app-habit-creation-page',
  imports: [FormSteps, RouterLink, ReactiveFormsModule, GeneralInfoForm],
  templateUrl: './habit-creation-page.html',
  styleUrl: './habit-creation-page.css',
})
export class HabitCreationPage {
  fb=inject(FormBuilder);
  steps=["General","Niveles","Misiones","Logros"]
  currentStep=signal(1);

  availableColors = [
    '#3B82F6', '#1D4ED8', '#6366F1', '#A855F7',
    '#10B981', '#14B8A6', '#84CC16', '#EC4899',
    '#F97316', '#F59E0B', '#EF4444', '#64748B'
  ];

  habitForm=this.fb.group({
    general:this.fb.group({}),
    levels:this.fb.group({}),
    missions:this.fb.group({}),
    achievements:this.fb.group({}),
  })

  moveToStep(step: number){
    this.currentStep.set(step);
  }

  addToForm(formGroup: {group: FormGroup, label: string}){
    if(formGroup.label==='general'){
      this.habitForm.setControl('general', formGroup.group);
      this.currentStep.update(v=>v+1);
    }

    console.log(this.habitForm.value);
  }
}
