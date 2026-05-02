import { Component, computed, inject, Input, output } from '@angular/core';
import { HabitProgressService } from '../../services/habit-progress-service';
import { MissionCard } from '../mission-card/mission-card';
import { LucideSquarePen } from "@lucide/angular";

@Component({
  selector: 'app-missions-level',
  imports: [MissionCard, LucideSquarePen],
  templateUrl: './missions-level.html',
  styleUrl: './missions-level.css',
})
export class MissionsLevel {
  private habitProgressSvc=inject(HabitProgressService);
  @Input() isOwner=false;
  missions=this.habitProgressSvc.missions;
  completedMissions=computed(()=>this.habitProgressSvc.completedMissions)
  totalMissions=computed(()=>this.habitProgressSvc.totalMissions)
  showAchievement=output<boolean>();
  open=output<number>();

  show(show: boolean){
    this.showAchievement.emit(show);
  }

  openModal(){
    this.open.emit(3);
  }
}
