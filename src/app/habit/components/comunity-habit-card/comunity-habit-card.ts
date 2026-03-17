import { Component, input } from '@angular/core';
import { Habit } from '../../interfaces/habit';

@Component({
  selector: 'comunity-habit-card',
  imports: [],
  templateUrl: './comunity-habit-card.html',
  styleUrl: './comunity-habit-card.css',
})
export class ComunityHabitCard {
  habit=input.required<Habit>();

  conlog(habit: Habit){
    console.log(habit);
  }
}
