import { Component, Input, input, output } from '@angular/core';

@Component({
  selector: 'app-form-steps',
  imports: [],
  templateUrl: './form-steps.html',
  styleUrl: './form-steps.css',
})
export class FormSteps {
  @Input() steps!:string[];
  currentStep=input.required<number>();
  nextStep=output<number>()

  goToStep(step: number){
    this.nextStep.emit(step);
  }
}
