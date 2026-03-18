import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'missionRemaining',
})
export class MissionRemainingPipe implements PipeTransform {

  transform(value: number): string {
    return value+(value>1?' misiones':' mision')+' para el siguiente nivel';
  }

}
