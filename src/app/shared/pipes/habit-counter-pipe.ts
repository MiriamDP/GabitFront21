import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'habitCounter',
})
export class HabitCounterPipe implements PipeTransform {

  transform(value: number|null|undefined): string {
    if(value===null || value===undefined) return 'No hay caminos';
    return value==1?`${value} camino`:`${value} caminos`;
  }

}
