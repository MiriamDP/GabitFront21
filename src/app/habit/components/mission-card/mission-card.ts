import { Component, inject, input } from '@angular/core';
import { Mission } from '../../interfaces/mission';
import { DatePipe } from '@angular/common';
import { HabitService } from '../../services/habit-service';
import { HabitProgressService } from '../../services/habit-progress-service';

@Component({
  selector: 'app-mission-card',
  imports: [DatePipe],
  templateUrl: './mission-card.html',
  styleUrl: './mission-card.css',
})
export class MissionCard {
  private habitSvc=inject(HabitService);
  private habitProgressSvc=inject(HabitProgressService);
  mission=input.required<Mission>();
  onCompleteMission(){

    this.habitSvc.completeMission(this.mission().idMission).subscribe({
        next: (response) => {
          this.habitProgressSvc.completedMission(this.mission().idMission);
          const { progress, level_up, unlocked_achievements } = response.data;

          // this.markMissionAsCompleted(missionId);
          // this.progress = progress;

          // if (level_up) {
          //   this.markCurrentLevelCompleted();
          //   this.showLevelUpModal = true;
          // }

          // if (unlocked_achievements?.length > 0) {
          //   this.newAchievements = unlocked_achievements;
          //   this.showAchievementModal = true;
          // }
        },
        error: (err) => console.error('Error al completar misión:', err)
      });
  }
}
