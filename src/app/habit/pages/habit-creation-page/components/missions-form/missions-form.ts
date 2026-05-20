import { Component, inject, Input, output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideArrowRight, LucideFile, LucideSquareX } from '@lucide/angular';
import { PluralPipe } from '@shared/pipes/plural-pipe';
import { ErrorMessageInput } from "@shared/components/error-message-input/error-message-input";

@Component({
  selector: 'app-missions-form',
  standalone: true,
  imports: [ReactiveFormsModule, PluralPipe, LucideSquareX, ErrorMessageInput, LucideArrowRight],
  templateUrl: './missions-form.html',
  styleUrls: ['./missions-form.css','../../../../../shared/styles/forms.css','../../../../../shared/styles/accesibility.css'],

})
export class MissionsForm {
  @Input({required: true}) missionTypes!:{value: string,label: string}[]; 
  @Input({required:true}) levelDetails!:FormArray;
  @Input({required:true}) missionsForm!:FormArray;
  private fb=inject(FormBuilder);
  expandedLevels:boolean[]=[];
  submit=output<boolean>();
  missionUpdateMessage='';

  get levelFormGroups(): FormGroup[] {
    return this.levelDetails.controls as FormGroup[];
  }

  getMissionsInALevel(levelIndex: number): number{
    return (this.missionsForm.at(levelIndex) as FormArray).length
  }

  getMissionsLevelArray(levelIndex: number):FormArray{
    return this.missionsForm.at(levelIndex) as FormArray
  }

  getMissionsLevelArrayFormGroup(levelIndex: number):FormGroup[]{
    return (this.missionsForm.at(levelIndex) as FormArray).controls as FormGroup[]
  }

  addMission(levelIndex: number){
    const missionArrayLevel=this.missionsForm.at(levelIndex) as FormArray;
    missionArrayLevel.push(this.createMissionFormGroup());
    this.expandedLevels[levelIndex] = true;
    this.missionUpdateMessage=`Misión añadida al nivel ${levelIndex+1}`;
  }

  createMissionFormGroup():FormGroup{
    return this.fb.group({
      description: ['', [Validators.required, Validators.minLength(5)]],
      points: [10, [Validators.required, Validators.min(1)]],
      type: [this.missionTypes[0].value, Validators.required],
      requirement: [1, [Validators.required, Validators.min(1),Validators.max(10)]]
    })
  }

  removeMission(levelIndex: number, missionIndex: number){
    const missionsArray=this.getMissionsLevelArray(levelIndex);
    missionsArray.removeAt(missionIndex);
    this.missionUpdateMessage=`Misión eliminada del nivel ${levelIndex+1}`;

  }

  onSubmit(){
    this.missionsForm.markAllAsTouched();
    if(this.missionsForm.valid){
      this.submit.emit(true)
    }
  }
}
