import { Component, inject, Input, input, output } from '@angular/core';
import { Mission } from '../../interfaces/mission';
import { DatePipe } from '@angular/common';
import { HabitService } from '../../services/habit-service';
import { HabitProgressService } from '../../services/habit-progress-service';
import { Achievement } from '../../interfaces/achievement';
import { LucideStar, LucideCheck, LucideCheckCheck } from "@lucide/angular";

@Component({
  selector: 'app-mission-card',
  imports: [DatePipe, LucideStar, LucideCheck, LucideCheckCheck],
  templateUrl: './mission-card.html',
  styleUrl: './mission-card.css',
})
export class MissionCard {
  private habitSvc=inject(HabitService);
  private habitProgressSvc=inject(HabitProgressService);
  mission=input.required<Mission>();
  showAchievement=output<boolean>();
  @Input() showButton=true;
  onCompleteMission(){

    this.habitSvc.completeMission(this.mission().idMission).subscribe({
        next: (response) => {
          this.habitProgressSvc.completedMission(this.mission().idMission);
          const { progress, level_up, unlocked_achievements } = response.data;

          if (unlocked_achievements?.length > 0) {
            this.habitProgressSvc.achievements.set(unlocked_achievements);
            this.showAchievement.emit(true);
          }
        },
        error: (err) => console.error('Error al completar misión:', err)
      });
  }

}
