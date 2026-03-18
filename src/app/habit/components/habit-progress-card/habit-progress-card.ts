import { Component, input } from '@angular/core';
import { Habit } from '../../interfaces/habit';
import { HabitSuscribed } from '../../interfaces/habit-suscribed';
import { DayCounterPipe } from '@shared/pipes/day-counter-pipe';
import { DatePipe } from '@angular/common';
import { MissionRemainingPipe } from '@shared/pipes/mission-remaining-pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-habit-progress-card',
  imports: [DayCounterPipe, DatePipe, MissionRemainingPipe, RouterLink],
  templateUrl: './habit-progress-card.html',
  styleUrl: './habit-progress-card.css',
})
export class HabitProgressCard {

  habit=input.required<HabitSuscribed>();

  print(){
    console.log(this.habit);
  }

  getCurrentLevelPercentage(): number {
    const total = this.habit().current_level_missions ?? 0;
    const completed = this.habit().current_level_completed ?? 0;
    if (total === 0) return 0;
    return Math.round((completed / total) * 100);
  }

  getMissionsRemaining():number{
    const total = this.habit().current_level_missions ?? 0;
    const completed = this.habit().current_level_completed ?? 0;
    return Math.max(0, total - completed);
  }
}
