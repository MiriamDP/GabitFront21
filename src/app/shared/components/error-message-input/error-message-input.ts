import { Component, input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormUtils } from '@utils/form-utils';

@Component({
  selector: 'app-error-message-input',
  imports: [],
  templateUrl: './error-message-input.html',
  styleUrl: './error-message-input.css',
})
export class ErrorMessageInput {
  formGroup=input.required<FormGroup>();
  fieldName=input.required<string>();
  formUtils=FormUtils;
}
