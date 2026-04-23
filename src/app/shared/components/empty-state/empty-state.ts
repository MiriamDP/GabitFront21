import { Component, input } from '@angular/core';
import { CreateHabitButton } from 'src/app/habit/components/create-habit-button/create-habit-button';

@Component({
  selector: 'app-empty-state',
  imports: [CreateHabitButton],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.css',
})
export class EmptyState {
  showNewButton=input(true);
  title=input.required<string>();
  subtitle=input.required<string>();
}
