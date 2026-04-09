import { Component, Input } from '@angular/core';
import { Achievement } from '../../interfaces/achievement';
import { DatePipe } from '@angular/common';
import { LucideDynamicIcon } from '@lucide/angular';

@Component({
  selector: 'app-achievement-card',
  imports: [DatePipe,LucideDynamicIcon],
  templateUrl: './achievement-card.html',
  styleUrl: './achievement-card.css',
})
export class AchievementCard {
  @Input() achievement!:Achievement;
  flippedIndex: number | null = null;
  flippedIndexPending: number | null = null;

  toggleFlip(index: number) {
    this.flippedIndex = this.flippedIndex === index ? null : index;
  }
  toggleFlipPending(index: number) {
    this.flippedIndexPending = this.flippedIndexPending === index ? null : index;
  }

  getAchievementOrigin(achievement: Achievement): string {
    // Asociado directamente al hábito
    if (achievement.mission) {
      return 'Mision';
    }
    if (achievement.level) {
      return 'Nivel';
    }
    if (achievement.habit) {
      return 'Habito';
    }
    return "Aplicacion";
  }
}
