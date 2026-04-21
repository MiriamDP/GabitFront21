import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'create-habit-button',
  imports: [RouterLink],
  templateUrl: './create-habit-button.html',
  styleUrl: './create-habit-button.css',
})
export class CreateHabitButton {
  @Input() text:string='Crear hábito';
}
