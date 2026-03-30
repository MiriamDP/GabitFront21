import { Component, input } from '@angular/core';

@Component({
  selector: 'app-message-result',
  imports: [],
  templateUrl: './message-result.html',
  styleUrl: './message-result.css',
})
export class MessageResult {
  submitMessage=input.required<string>();
}
