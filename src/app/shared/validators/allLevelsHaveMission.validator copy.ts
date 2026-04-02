import { AbstractControl, FormArray, ValidationErrors, ValidatorFn } from "@angular/forms";


export function allLevelsHaveMissionValidator(): ValidatorFn 
{

  return (control: AbstractControl): ValidationErrors | null => {
    if(!(control instanceof FormArray)) return null;
    const invalidLevel=control.controls.find(levelArray=>!(levelArray instanceof FormArray) || levelArray.length===0);

    return invalidLevel?{missingMission: true}:null;
  };
}
