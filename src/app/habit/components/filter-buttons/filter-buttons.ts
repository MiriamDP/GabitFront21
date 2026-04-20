import { Component, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-filter-buttons',
  imports: [RouterLink],
  templateUrl: './filter-buttons.html',
  styleUrl: './filter-buttons.css',
})
export class FilterButtons {
  buttons=input.required<any[]>();
  query=output<string>();
  querySelected=input.required<string>();
  showNewButton=input(false);
}
