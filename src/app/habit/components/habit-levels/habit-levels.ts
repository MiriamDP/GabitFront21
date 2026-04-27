import { Component, inject, input, output } from '@angular/core';
import { HabitDetail, Level } from '../../interfaces/habit';
import { PluralPipe } from '@shared/pipes/plural-pipe';
import { DecimalPipe, NgClass } from '@angular/common';
import { HabitProgressService } from '../../services/habit-progress-service';
import { LucideChevronDown, LucideChevronUp } from "@lucide/angular";

@Component({
  selector: 'app-habit-levels',
  imports: [PluralPipe, NgClass, DecimalPipe, LucideChevronDown, LucideChevronUp],
  templateUrl: './habit-levels.html',
  styleUrl: './habit-levels.css',
})
export class HabitLevels {
  private habitProgressSvc=inject(HabitProgressService);
  levels=this.habitProgressSvc.levels;
  currentLevel=this.habitProgressSvc.currentLevel;
  levelSelected=output<Level>();
  isOpen=false;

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
}
