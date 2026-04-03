import { Component, Input, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-form-steps',
  imports: [],
  templateUrl: './form-steps.html',
  styleUrl: './form-steps.css',
})
export class FormSteps {
  @Input() steps!:string[];
  validSteps=input.required<number[]>();
  currentStep=input.required<number>();
  nextStep=output<number>()

  goToStep(step: number){
    if(this.validSteps().includes(step)){
      this.nextStep.emit(step);
    }
  }
}
