import { Component, input, output, signal } from '@angular/core';
import { CreateHabitButton } from "../create-habit-button/create-habit-button";
import { ButtonNavFilter } from '@shared/interfaces/button-nav-filter';
import { LucideAArrowUp, LucideDynamicIcon } from "@lucide/angular";

@Component({
  selector: 'app-filter-buttons',
  imports: [CreateHabitButton, LucideDynamicIcon],
  templateUrl: './filter-buttons.html',
  styleUrl: './filter-buttons.css',
})
export class FilterButtons {
  buttons=input.required<ButtonNavFilter[]>();
  query=output<string>();
  querySelected=input.required<string>();
  showNewButton=input(false);
}
