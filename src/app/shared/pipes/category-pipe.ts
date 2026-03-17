import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'category',
})
export class CategoryPipe implements PipeTransform {

  transform(value: string|null|undefined): string {
    return value?value:'General';
  }

}
