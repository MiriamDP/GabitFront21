import { Component, inject, Input, output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PluralPipe } from '@shared/pipes/plural-pipe';
import { ErrorMessageInput } from "@shared/components/error-message-input/error-message-input";
import { LucideArrowRight } from '@lucide/angular';

@Component({
  selector: 'app-levels-form',
  imports: [ReactiveFormsModule, PluralPipe, ErrorMessageInput, LucideArrowRight],
  templateUrl: './levels-form.html',
  styleUrls: ['./levels-form.css','../../../../../shared/styles/forms.css'],

})
export class LevelsForm {
  private fb=inject(FormBuilder);
  @Input({required: true}) levelsForm!: FormGroup;
  @Input({required: true}) missionForm!: FormArray;
  submit=output<boolean>();

  get levelDetails():FormArray{
    return this.levelsForm.get('levelDetails') as FormArray;
  }

  ngOnInit() {
    const numberControl = this.levelsForm.get('numberOfLevels');

    // Inicializa los detalles según el valor actual del slider
    this.setLevelDetails(numberControl?.value || 0);

    numberControl?.valueChanges.subscribe((numLevels: number) => {
      this.setLevelDetails(numLevels);
    });
  }

  setLevelDetails(numLevels: number) {
    const levelDetails = this.levelDetails;
    const levelNames = ["Principiante", "Intermedio", "Avanzado", "Experto", "Maestro"];
    
    // Ajusta el FormArray para que tenga exactamente numLevels elementos
    while (levelDetails.length < numLevels) {
      const index=levelDetails.length;
      const defaultName = levelNames[index] || `Nivel ${index+1}`;
      
      levelDetails.push(
        this.fb.group({
          name: [defaultName, [Validators.required, Validators.minLength(3)]],
          description:['',[Validators.required, Validators.minLength(10)]]
        })
      );
      this.missionForm.push(this.fb.array([]));
    }

    while (levelDetails.length > numLevels) {
      levelDetails.removeAt(levelDetails.length - 1);
      this.missionForm.removeAt(levelDetails.length - 1);
    }
  }

  get levelFormGroups(): FormGroup[] {
    return this.levelDetails.controls as FormGroup[];
  }

  onSubmit(){
    this.levelsForm.markAllAsTouched();
    if(this.levelsForm.valid){
      this.submit.emit(true);
    }
  }
}
