import { Component, input } from '@angular/core';
import { Habit } from '../../interfaces/habit';
import { LucideAngularModule } from 'lucide-angular';
import { CategoryPipe } from '@shared/pipes/category-pipe';

@Component({
  selector: 'comunity-habit-card',
  imports: [LucideAngularModule, CategoryPipe],
  templateUrl: './comunity-habit-card.html',
  styleUrl: './comunity-habit-card.css',
})
export class ComunityHabitCard {
  habit=input.required<Habit>();

  conlog(habit: Habit){
    console.log(habit);
  }
}
