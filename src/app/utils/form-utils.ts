import { AbstractControl, Form, FormGroup, ValidationErrors } from "@angular/forms";

export class FormUtils{
    static emailPattern='^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
    static passwordPattern='^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$'; //de momento solo valida que sean 8 caracteres

    /**
     * Recibe el formulario y el campo a validar del mismo. Si el campo contiene errores de validacion
     * y ha sido tocado por el usuario devuelve true, si no se cumple una de las condiciones devuelve null
     * Sirve para verificar que el campo es valido o no
     * @param form 
     * @param fieldName 
     * @returns 
     */
    static isInvalidField(form: FormGroup, fieldName: string):boolean|null
    {
        return (form.controls[fieldName].errors && form.controls[fieldName].touched)
    }

    /**
     * Obtiene el mensaje de error del campo si este tiene errores
     * @param form 
     * @param fieldName 
     * @returns 
     */
    static getFieldError(form: FormGroup, fieldName: string): string|null
    {
        if(!form.controls[fieldName]) return null;
        const errors=form.controls[fieldName].errors ?? {};
        return this.getTextErrorMessage(errors);
    }

    /**
     * Recorre la lista de errores del campo y devuelve el primer mensaje de error que coincida con uno de los errores.
     * Si no encuentra ningun error que coincida devuelve null
     * @param errors 
     * @returns 
     */
    static getTextErrorMessage(errors: ValidationErrors):string|null
    {
        for(const key of Object.keys(errors)){
            switch(key){
                case 'required': return 'Este campo es obligatorio';
                case 'min': return `Valor mínimo permitido ${errors["min"]?.min}`;
                case 'email': return `Introduzca un email válido`;
                case 'passwordNotEquals': return `Ambas contraseñas deben ser iguales`;
                case 'minlength': return `El campo debe tener al menos ${errors["minlength"]?.requiredLength} carácteres`;
                case 'pattern':
                    if(errors['pattern'].requiredPattern==FormUtils.passwordPattern){
                        return "La contraseña debe tener al menos 8 caracteres, una mayúscula, un número y un caracter especial";
                    }
                    if(errors['pattern'].requiredPattern==FormUtils.emailPattern){
                        return "El email no es correcto. El email debe tener el siguiente formato micorreo@mail.com";
                    }
                    return 'Error de patrón';
                case 'invalidFile':
                    return "No es un fichero";
                case 'invalidType':
                    return "Solo se admiten imágenes png o jpg o jpeg";
                case 'maxSizeExceeded':
                    return `Tamaño máximo superado. La imagen debe ser menor a ${errors['maxSize']/(1024*1024)} MB`;
                case 'inArray':
                    return `El valor introducido no esta entre los valores disponibles válidos`
            }
        }

        return null;
    }

    /**
     * Comprueba si ambas contraseñas son iguales, en caso contrario devuelve el error de validacion correspondiente
     * @param password1 
     * @param password2 
     * @returns 
     */
    static bothPasswordEquals(password1:string, password2:string): ValidationErrors|null
    {
        return (formGroup:AbstractControl)=>{
            const password1Value=formGroup.get(password1)?.value;
            const password2Value=formGroup.get(password2)?.value;
            return password1Value===password2Value?null:{passwordNotEquals:true};
        }
    }


    /**
     * Comrpueba si dos campos son iguales, en caso contrario devuelve el error de validacion correspondiente
     * @param field1 
     * @param field2 
     * @returns 
     */
    static isFieldOneEqualTwo(field1: string, field2: string){
        return (formGroup: AbstractControl)=>{
            const field1Value=formGroup.get(field1)?.value;
            const field2Value=formGroup.get(field2)?.value;

            return field1Value===field2Value?null:{fieldsNotEqual:true}

        }
    }

    /**
     * Comprueba si la imagen subida por el usuario cumple los requisitos en caso contrario, añade los validadores de error correspondientes
     * @param form 
     * @param fieldName 
     * @param allowedTypes 
     * @param maxSizeMB 
     * @returns 
     */
    static isValidPhoto(form: FormGroup, fieldName: string, allowedTypes: string[]=['image/jpeg','image/png'], maxSizeMB: number=5):ValidationErrors|null
    {
        const file=form.controls[fieldName];
        if(!file) return null;
        if(!(file instanceof File)){
            return {invalidFile: true}
        }
        if(!allowedTypes.includes(file.type)){
            return {invalidFileType: true}
        }
        const maxSize=maxSizeMB*1024*1024;
        if(file.size>maxSize){
            return {maxSizeExceeded: true}
        }
        return null;

    }

}