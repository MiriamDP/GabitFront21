import { Component, input } from '@angular/core';
import { HabitSuscribed } from '../../interfaces/habit-suscribed';
import { DayCounterPipe } from '@shared/pipes/day-counter-pipe';
import { MissionRemainingPipe } from '@shared/pipes/mission-remaining-pipe';
import { RouterLink } from '@angular/router';
import { LucideZap, LucideCalendar1, LucideCircleCheck, LucideLock } from "@lucide/angular";

@Component({
  selector: 'app-habit-progress-card',
  imports: [DayCounterPipe, MissionRemainingPipe, RouterLink, LucideZap, LucideCalendar1, LucideCircleCheck, LucideLock],
  templateUrl: './habit-progress-card.html',
  styleUrls: ['./habit-progress-card.css','../../../shared/styles/habit-card.css','../../../shared/styles/accesibility.css'],

})
export class HabitProgressCard {

  habit=input.required<HabitSuscribed>();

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
