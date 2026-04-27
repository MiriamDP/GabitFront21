import { Component, computed, inject, Input, input } from '@angular/core';
import { HabitProgressService } from '../../services/habit-progress-service';
import { Level } from '../../interfaces/habit';
import { LucideStar, LucideListCheck, LucideListChecks, LucideDynamicIcon, LucideCircleCheck, LucideTarget, LucideChevronDown, LucideChevronUp } from "@lucide/angular";

@Component({
  selector: 'app-habit-level-progress',
  imports: [LucideStar, LucideListChecks, LucideDynamicIcon, LucideChevronDown, LucideChevronUp],
  templateUrl: './habit-level-progress.html',
  styleUrl: './habit-level-progress.css',
})
export class HabitLevelProgress {
  private habitProgressSvc=inject(HabitProgressService);
  @Input() habitColor!:string;
  isOpen=false;
  icons={
    "check":LucideCircleCheck,
    "target": LucideTarget
  }

  level=this.habitProgressSvc.levelSelected;
  isLevelCompleted=computed(()=>this.habitProgressSvc.isLevelCompleted);
  totalPoints=computed(()=>this.habitProgressSvc.totalPoints);
  gainedPoints=computed(()=>this.habitProgressSvc.currentPoints);
  totalMissions=computed(()=>this.habitProgressSvc.totalMissions);
  completedMissions=computed(()=>this.habitProgressSvc.completedMissions);
  completionPercentage=computed(()=>this.habitProgressSvc.completionPercentage);
  levelStatus=computed(()=>this.habitProgressSvc.levelStatus);
  statusMessage=computed(()=>this.habitProgressSvc.statusMessage);

  toggleInfo(){
    this.isOpen=!this.isOpen;
  }

}
