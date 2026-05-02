import { Component, inject, Input, input, output, signal } from '@angular/core';
import { HabitDetail, Level } from '../../interfaces/habit';
import { PluralPipe } from '@shared/pipes/plural-pipe';
import { DecimalPipe, NgClass } from '@angular/common';
import { HabitProgressService } from '../../services/habit-progress-service';
import { LucideChevronDown, LucideChevronUp, LucideCheck, LucideZap, LucideLock, LucideDynamicIcon, LucideSquarePen } from "@lucide/angular";

@Component({
  selector: 'app-habit-levels',
  imports: [PluralPipe, NgClass, DecimalPipe, LucideChevronDown, LucideChevronUp, LucideCheck, LucideZap, LucideLock, LucideDynamicIcon, LucideSquarePen],
  templateUrl: './habit-levels.html',
  styleUrl: './habit-levels.css',
})
export class HabitLevels {
  private habitProgressSvc=inject(HabitProgressService);
  @Input() isOwner=false;
  levels=this.habitProgressSvc.levels;
  currentLevel=this.habitProgressSvc.currentLevel;
  levelSelected=output<Level>();
  isOpen=false;
  open=output<number>();

  isLevelUnlocked(level: Level):boolean{
    return this.habitProgressSvc.isLevelUnlocked(level);
  }

  isCurrentLevel(level: Level): boolean {
    return this.habitProgressSvc.isCurrentLevel(level);
  }

  onLevelClick(level: Level): void {
    // Si el nivel está bloqueado, no hacemos nada
    if (!this.isLevelUnlocked(level)) {
      return;
    }
    this.habitProgressSvc.levelSelected.set(level);
  }

  getLevelProgress(level:Level)
  {
    return this.habitProgressSvc.getLevelProgress(level);
  }

  toggleLevels(){
    this.isOpen=!this.isOpen;
  }

  getLevelStatusIcon(level: Level){
    if(level.completed){
      return LucideCheck;
    }else if(this.isCurrentLevel(level)){
      return LucideZap;
    }else{
      return LucideLock;
    }
  }

  openEdit(){
    this.open.emit(2);
  }
}
