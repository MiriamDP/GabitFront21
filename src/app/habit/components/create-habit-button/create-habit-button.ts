import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucidePlus } from "@lucide/angular";

@Component({
  selector: 'create-habit-button',
  imports: [RouterLink, LucidePlus],
  templateUrl: './create-habit-button.html',
  styleUrls: ['./create-habit-button.css','../../../shared/styles/accesibility.css'],
})
export class CreateHabitButton {
  @Input() text:string='Crear hábito';
}
