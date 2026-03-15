import { Component, input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormUtils } from '@utils/form-utils';

@Component({
  selector: 'app-error-message-photo',
  imports: [],
  templateUrl: './error-message-photo.html',
  styleUrl: './error-message-photo.css',
})
export class ErrorMessagePhoto {
  formGroup=input.required<FormGroup>();
  fieldName=input.required<string>();
  formUtils=FormUtils;
}
