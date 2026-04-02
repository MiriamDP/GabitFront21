import { Component, inject, Input, output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { required } from '@angular/forms/signals';
import { PluralPipe } from '@shared/pipes/plural-pipe';

@Component({
  selector: 'app-missions-form',
  imports: [ReactiveFormsModule,PluralPipe],
  templateUrl: './missions-form.html',
  styleUrl: './missions-form.css',
})
export class MissionsForm {
  @Input({required: true}) missionTypes!:{value: string,label: string}[]; 
  @Input({required:true}) levelDetails!:FormArray;
  @Input({required:true}) missionsForm!:FormArray;
  private fb=inject(FormBuilder);
  expandedLevels:boolean[]=[];
  submit=output<boolean>();

  get levelFormGroups(): FormGroup[] {
    return this.levelDetails.controls as FormGroup[];
  }

  getMissionsInALevel(levelIndex: number): number{
    return (this.missionsForm.at(levelIndex) as FormArray).length
  }

  getMissionsLevelArray(levelIndex: number):FormArray{
    return this.missionsForm.at(levelIndex) as FormArray
  }

  addMission(levelIndex: number){
    const missionArrayLevel=this.missionsForm.at(levelIndex) as FormArray;
    missionArrayLevel.push(this.createMissionFormGroup());
    this.expandedLevels[levelIndex] = true;
  }

  createMissionFormGroup():FormGroup{
    return this.fb.group({
      description: ['', [Validators.required, Validators.minLength(5)]],
      points: [10, [Validators.required, Validators.min(1)]],
      type: ['diaria', Validators.required],
      requirement: [1, [Validators.required, Validators.min(1)]]
    })
  }

  removeMission(levelIndex: number, missionIndex: number){
    const missionsArray=this.getMissionsLevelArray(levelIndex);
    missionsArray.removeAt(missionIndex);
  }

  onSubmit(){
    this.missionsForm.markAllAsTouched();
    if(this.missionsForm.valid){
      this.submit.emit(true)
    }
  }
}
