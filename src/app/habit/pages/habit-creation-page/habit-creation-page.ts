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
import { AVAILABLE_COLORS, MISSION_TYPES } from '@utils/habits-options';

@Component({
  selector: 'app-habit-creation-page',
  imports: [FormSteps, RouterLink, ReactiveFormsModule, GeneralInfoForm, LevelsForm, MissionsForm, AchievementForm],
  templateUrl: './habit-creation-page.html',
  styleUrls: ['./habit-creation-page.css'],
})
export class HabitCreationPage {
private habitSvc = inject(HabitService);
private router = inject(Router);
fb = inject(FormBuilder);
steps = ["General", "Niveles", "Misiones", "Logros"];
currentStep = signal(1);
validSteps = signal([1]);

availableColors = AVAILABLE_COLORS;
missionTypes = MISSION_TYPES;

habitForm = this.fb.group({
  general: this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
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
  missions: this.fb.array([], allLevelsHaveMissionValidator()),
  achievements: this.fb.array([]),
});


moveToStep(step: number) {
  this.currentStep.set(step);
}

nextStep(submit: boolean) {
  if (submit) {
    if (this.currentStep() + 1 <= this.steps.length) {
      this.currentStep.update(v => v + 1)
      this.validSteps().push(this.currentStep());
    } else {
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
get levelDetails(): FormArray {
  return this.habitForm.get('levels')?.get('levelDetails') as FormArray;
}

onSubmit() {
  this.habitForm.markAllAsTouched();
  if (this.habitForm.valid) {
    let habit = HabitCreationMapper.habitFormToHabitCreationRequest(this.habitForm);
    this.habitSvc.createHabit(habit).subscribe({
      next: (resp) => {
        this.router.navigateByUrl('/my-gabit/dashboard');
      },
      error: (resp) => {
        console.error(resp.message);
      }
    });
  }
}
}