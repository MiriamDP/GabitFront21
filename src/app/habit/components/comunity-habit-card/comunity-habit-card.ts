import { Component, input } from '@angular/core';
import { Habit } from '../../interfaces/habit';
import { CategoryPipe } from '@shared/pipes/category-pipe';

@Component({
  selector: 'comunity-habit-card',
  imports: [CategoryPipe],
  templateUrl: './comunity-habit-card.html',
  styleUrl: './comunity-habit-card.css',
})
export class ComunityHabitCard {
  habit=input.required<Habit>();

  conlog(habit: Habit){
    console.log(habit);
  }
}
