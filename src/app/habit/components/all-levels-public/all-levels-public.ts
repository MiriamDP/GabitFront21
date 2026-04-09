import { Component, input, Input, linkedSignal, output, signal } from '@angular/core';
import { Level } from '../../interfaces/habit';
import { NgClass } from '@angular/common';
import { PluralPipe } from '@shared/pipes/plural-pipe';

@Component({
  selector: 'app-all-levels-public',
  imports: [PluralPipe, NgClass],
  templateUrl: './all-levels-public.html',
  styleUrl: './all-levels-public.css',
})
export class AllLevelsPublic {
  levels = input.required<Level[]>();
  currentLevel = linkedSignal(() => {
    const lvls = this.levels();           
    return lvls?.length ? lvls[0].idLevel : 0;
  });
  levelSelected=output<number>();

  onLevelClick(level: Level) {
    this.currentLevel.set(level.idLevel);
    const index=this.levels().findIndex(l=>l.idLevel===level.idLevel);
    this.levelSelected.emit(index);
  }
}
