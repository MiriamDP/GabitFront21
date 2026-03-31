import { Component, Input } from '@angular/core';
import { Achievement } from '../../interfaces/achievement';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-achievement-uncompleted-card',
  imports: [RouterLink],
  templateUrl: './achievement-uncompleted-card.html',
  styleUrl: './achievement-uncompleted-card.css',
})
export class AchievementUncompletedCard {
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
