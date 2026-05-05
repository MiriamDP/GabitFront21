import { Component, input } from '@angular/core';
import { Habit } from '../../interfaces/habit';
import { CategoryPipe } from '@shared/pipes/category-pipe';
import { RouterLink } from '@angular/router';
import { LucideHeart, LucideMessageCircle } from '@lucide/angular';

@Component({
  selector: 'comunity-habit-card',
  imports: [CategoryPipe, RouterLink, LucideHeart, LucideMessageCircle],
  templateUrl: './comunity-habit-card.html',
  styleUrls: ['./comunity-habit-card.css','../../../shared/styles/habit-card.css'],
})
export class ComunityHabitCard {
  habit = input.required<Habit>();

  conlog(habit: Habit){
    console.log(habit);
  }
}