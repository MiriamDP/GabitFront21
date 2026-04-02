import { Component, inject, signal } from '@angular/core';
import { FormSteps } from '@shared/components/form-steps/form-steps';
import { RouterLink } from "@angular/router";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GeneralInfoForm } from './components/general-info-form/general-info-form';
import { HabitService } from '../../services/habit-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { inArrayValidator } from '@shared/validators/inArray.validator';
import { LevelsForm } from './components/levels-form/levels-form';

@Component({
  selector: 'app-habit-creation-page',
  imports: [FormSteps, RouterLink, ReactiveFormsModule, GeneralInfoForm, LevelsForm],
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
    general:this.fb.group({
    name:['',[Validators.required,Validators.minLength(3),Validators.maxLength(50)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
    category: ['', [Validators.required]],
    color: ['#3B82F6', [Validators.required, inArrayValidator(this.availableColors)]],
    isPublic: [false]
  }),
    levels: this.fb.group({
      numberOfLevels: [3, [Validators.required, Validators.min(1), Validators.max(10)]],
        //Detalles de cada nivel, nombre y puntos requeridos
        levelDetails: this.fb.array([])
      }),
    missions:this.fb.group({}),
    achievements:this.fb.group({}),
  })

  moveToStep(step: number){
    this.currentStep.set(step);
  }

  nextStep(submit: boolean){
    console.log(this.currentStep())
    if(submit){
      if(this.currentStep()+1<this.steps.length){
        console.log(this.currentStep())
        this.currentStep.update(v=>v+1)
        console.log(this.habitForm.value);
        console.log(this.currentStep())
      }else{
        console.log("Enviar al backend");
      }
    }
  }

  get generalForm(): FormGroup {
  return this.habitForm.get('general') as FormGroup;
}
  get levelsForm(): FormGroup {
  return this.habitForm.get('levels') as FormGroup;
}
}
