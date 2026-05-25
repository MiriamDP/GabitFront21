import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-message-result',
  imports: [],
  templateUrl: './message-result.html',
  styleUrl: './message-result.css',
})
export class MessageResult {
  submitMessage=input.required<string>();
  isError = computed(() => /error|fallid|intentalo|inténtalo/i.test(this.submitMessage()));
}
