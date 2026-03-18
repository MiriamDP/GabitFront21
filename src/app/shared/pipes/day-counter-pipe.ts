import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dayCounter',
})
export class DayCounterPipe implements PipeTransform {

  transform(value: number): string {
    return 'Comenzado hace '+`${value}`+(value>1?` dias`:` dia`);
  }

}
