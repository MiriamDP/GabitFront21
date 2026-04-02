import { Component, inject, Input } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmptyState } from '@shared/components/empty-state/empty-state';

@Component({
  selector: 'app-achievement-form',
  imports: [EmptyState, ReactiveFormsModule],
  templateUrl: './achievement-form.html',
  styleUrl: './achievement-form.css',
})
export class AchievementForm {
 @Input({required: true}) achievementsForm!:FormArray;
 private fb=inject(FormBuilder);

 addAchievement(){
  this.achievementsForm.push(this.createAchievementFormGroup());
 }

 createAchievementFormGroup(){
      return this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3)]],
      description: ["", [Validators.required, Validators.minLength(10)]],
      associationType: ["habit"],           // "habit" | "level" | "mission"
      associationIndex: [null],             // índice del nivel (para tipo "level")
      associationLevelIndex: [null],        // índice del nivel (para tipo "mission")
      associationMissionIndex: [null],      // índice de la misión dentro del nivel
    });
 }
}
