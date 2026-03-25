import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HabitDetail } from '../../interfaces/habit';

@Component({
  selector: 'app-habit-description',
  imports: [RouterLink],
  templateUrl: './habit-description.html',
  styleUrl: './habit-description.css',
})
export class HabitDescription {
  habit=input.required<HabitDetail>();
}
