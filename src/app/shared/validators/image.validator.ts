import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";


export function imageValidator(allowedTypes: string[] = ['image/png', 'image/jpeg'], maxSizeMB: number = 5): ValidatorFn 
{

  return (control: AbstractControl): ValidationErrors | null => {

    const file = control.value;

    if (!file) return null;

    if (!(file instanceof File)) {
      return { invalidFile: true };
    }

    if (!allowedTypes.includes(file.type)) {
      return { invalidType: true };
    }

    const maxSize = maxSizeMB * 1024 * 1024;

    if (file.size > maxSize) {
      return { maxSizeExceeded: true,
                maxSize: maxSize
       };
    }

    return null;
  };
}
