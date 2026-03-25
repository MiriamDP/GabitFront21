import { Component, computed, inject, Input, input } from '@angular/core';
import { HabitProgressService } from '../../services/habit-progress-service';
import { Level } from '../../interfaces/habit';

@Component({
  selector: 'app-habit-level-progress',
  imports: [],
  templateUrl: './habit-level-progress.html',
  styleUrl: './habit-level-progress.css',
})
export class HabitLevelProgress {
  private habitProgressSvc=inject(HabitProgressService);
  @Input() habitColor!:string;

  level=this.habitProgressSvc.levelSelected;
  isLevelCompleted=computed(()=>this.habitProgressSvc.isLevelCompleted);
  totalPoints=computed(()=>this.habitProgressSvc.totalPoints);
  gainedPoints=computed(()=>this.habitProgressSvc.currentPoints);
  totalMissions=computed(()=>this.habitProgressSvc.totalMissions);
  completedMissions=computed(()=>this.habitProgressSvc.completedMissions);
  completionPercentage=computed(()=>this.habitProgressSvc.completionPercentage);
  levelStatus=computed(()=>this.habitProgressSvc.levelStatus);
  statusMessage=computed(()=>this.habitProgressSvc.statusMessage);

}
