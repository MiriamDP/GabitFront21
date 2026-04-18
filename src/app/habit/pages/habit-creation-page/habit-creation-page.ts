import { Component, inject, signal } from '@angular/core';
import { FormSteps } from '@shared/components/form-steps/form-steps';
import { Router, RouterLink } from "@angular/router";
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GeneralInfoForm } from './components/general-info-form/general-info-form';
import { inArrayValidator } from '@shared/validators/inArray.validator';
import { LevelsForm } from './components/levels-form/levels-form';
import { MissionsForm } from './components/missions-form/missions-form';
import { allLevelsHaveMissionValidator } from '@shared/validators/allLevelsHaveMission.validator copy';
import { AchievementForm } from './components/achievement-form/achievement-form';
import { HabitCreationMapper } from '../../mapper/habit-creation.mapper';
import { HabitService } from '../../services/habit-service';

@Component({
  selector: 'app-habit-creation-page',
  imports: [FormSteps, RouterLink, ReactiveFormsModule, GeneralInfoForm, LevelsForm,MissionsForm,AchievementForm],
  templateUrl: './habit-creation-page.html',
  styleUrl: './habit-creation-page.css',
})
export class HabitCreationPage {
  private habitSvc=inject(HabitService);
  private router=inject(Router);
  fb=inject(FormBuilder);
  steps=["General","Niveles","Misiones","Logros"]
  currentStep=signal(1);
  validSteps=signal([1]);

  availableColors = [
    '#3B82F6', '#1D4ED8', '#6366F1', '#A855F7',
    '#10B981', '#14B8A6', '#84CC16', '#EC4899',
    '#F97316', '#F59E0B', '#EF4444', '#64748B'
  ];

    missionTypes = [
      { value: 'daily', label: 'Diaria' },
      { value: 'weekly', label: 'Semanal' },
      { value: 'unique', label: 'Única' }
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
    missions:this.fb.array([],allLevelsHaveMissionValidator()),
    achievements:this.fb.array([]),
  })

  moveToStep(step: number){
    this.currentStep.set(step);
  }

  nextStep(submit: boolean){
    if(submit){
      if(this.currentStep()+1<=this.steps.length){
        this.currentStep.update(v=>v+1)
        this.validSteps().push(this.currentStep());
      }else{
        this.onSubmit();
      }
    }
  }

  get generalForm(): FormGroup {
  return this.habitForm.get('general') as FormGroup;
}
  get levelsForm(): FormGroup {
  return this.habitForm.get('levels') as FormGroup;
}
  get missionsForm(): FormArray {
    return this.habitForm.get('missions') as FormArray;
  }
  get achievementsForm(): FormArray {
    return this.habitForm.get('achievements') as FormArray;
  }

  get levelDetails(): FormArray{
    return this.habitForm.get('levels')?.get('levelDetails') as FormArray;
  }

  onSubmit(){
    this.habitForm.markAllAsTouched();
    if(this.habitForm.valid){
      console.log(this.habitForm.value);
      let habit=HabitCreationMapper.habitFormToHabitCreationRequest(this.habitForm);
      console.log('HabitMap', habit);
      this.habitSvc.createHabit(habit).subscribe({
        next:(resp)=>{
          console.log(resp.message);
          this.router.navigate(['/my-gabit/dashboard']);
        },
        error:(resp)=>{
          console.error(resp.message);
        }
      });
    }
  }
}
