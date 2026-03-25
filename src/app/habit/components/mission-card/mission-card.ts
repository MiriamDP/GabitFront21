import { Component, inject, input, output } from '@angular/core';
import { Mission } from '../../interfaces/mission';
import { DatePipe } from '@angular/common';
import { HabitService } from '../../services/habit-service';
import { HabitProgressService } from '../../services/habit-progress-service';
import { Achievement } from '../../interfaces/achievement';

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
  showAchievement=output<boolean>();
  onCompleteMission(){

    this.habitSvc.completeMission(this.mission().idMission).subscribe({
        next: (response) => {
          this.habitProgressSvc.completedMission(this.mission().idMission);
          const { progress, level_up, unlocked_achievements } = response.data;

          if (unlocked_achievements?.length > 0) {
            console.log(unlocked_achievements);
            this.habitProgressSvc.achievements.set(unlocked_achievements);
            this.showAchievement.emit(true);
          }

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
