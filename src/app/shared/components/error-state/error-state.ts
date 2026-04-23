import { Component, Input, output } from '@angular/core';

@Component({
  selector: 'app-error-state',
  imports: [],
  templateUrl: './error-state.html',
  styleUrl: './error-state.css',
})
export class ErrorState {
  @Input() message:string='Ha ocurrido un error. Inténtelo de nuevo';
  retry=output<boolean>();
}
