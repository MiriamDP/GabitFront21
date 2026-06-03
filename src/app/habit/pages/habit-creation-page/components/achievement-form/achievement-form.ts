import { Component, inject, Input, output, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideDynamicIcon, LucideSave, LucideSquareX, LucideTrophy } from '@lucide/angular';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ErrorMessageInput } from '@shared/components/error-message-input/error-message-input';
import { ICONS_AVAILABLE } from '@utils/lucide-icons-availables';

@Component({
  selector: 'app-achievement-form',
  imports: [EmptyState, ReactiveFormsModule, LucideSave, LucideDynamicIcon, LucideSquareX, ErrorMessageInput],
  templateUrl: './achievement-form.html',
  styleUrls: ['./achievement-form.css', '../../../../../shared/styles/forms.css'],
})
export class AchievementForm {
  @Input({ required: true }) achievementsForm!: FormArray;
  @Input({ required: true }) levelDetails!: FormArray;
  @Input({ required: true }) missionsForm!: FormArray;
  submit = output<boolean>();
  icons = Object.entries(ICONS_AVAILABLE).map(([key, value]) => ({ key, value }));
  openIcons = signal<number | null>(null);

  private fb = inject(FormBuilder);

  addAchievement() {
    this.achievementsForm.push(this.createAchievementFormGroup());
  }

  createAchievementFormGroup() {
    return this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3)]],
      icon: [this.icons[0].key, Validators.required],
      description: ["", [Validators.required, Validators.minLength(10)]],
      associationType: ["habit"],           // "habit" | "level" | "mission"
      idLevel: [null],             // índice del nivel (para tipo "level")
      idLevelMission: [null],        // índice del nivel (para tipo "mission")
      idMission: [null],      // índice de la misión dentro del nivel
    });
  }

  get levelFormGroups(): FormGroup[] {
    return this.levelDetails.controls as FormGroup[];
  }

  getMissionsInALevel(levelIndex: number): FormArray {
    return this.missionsForm.at(levelIndex) as FormArray;
  }

  removeAchievement(index: number) {
    this.achievementsForm.removeAt(index);
  }

  onSubmit() {
    this.achievementsForm.markAllAsTouched();
    if (this.achievementsForm.length === 0 || this.achievementsForm.valid) {
      this.submit.emit(true);
    }
  }

  getAchievementsFormGroup(): FormGroup[] {
    return this.achievementsForm.controls as FormGroup[]
  }

  getSelectedIcon(achievement: FormGroup) {
    const key = achievement.get('icon')?.value;
    return this.icons.find(icon => icon.key === key)?.value ?? LucideTrophy;
  }
}
