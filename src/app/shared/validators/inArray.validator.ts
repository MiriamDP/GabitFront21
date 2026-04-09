import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";


export function inArrayValidator(data: any[]): ValidatorFn 
{

  return (control: AbstractControl): ValidationErrors | null => {

    const value = control.value;

    return data.includes(value)?null:{inArray:false}
  };
}
