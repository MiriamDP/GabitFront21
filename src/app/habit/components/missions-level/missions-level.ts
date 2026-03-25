import { Component, computed, inject } from '@angular/core';
import { HabitProgressService } from '../../services/habit-progress-service';
import { MissionCard } from '../mission-card/mission-card';

@Component({
  selector: 'app-missions-level',
  imports: [MissionCard],
  templateUrl: './missions-level.html',
  styleUrl: './missions-level.css',
})
export class MissionsLevel {
  private habitProgressSvc=inject(HabitProgressService);
  missions=this.habitProgressSvc.missions;
  completedMissions=computed(()=>this.habitProgressSvc.completedMissions)
  totalMissions=computed(()=>this.habitProgressSvc.totalMissions)
}
