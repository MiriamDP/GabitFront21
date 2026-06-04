import { Component, Input } from '@angular/core';
import { Achievement } from '../../interfaces/achievement';
import { RouterLink } from '@angular/router';
import { LucideLock } from '@lucide/angular';

@Component({
  selector: 'app-achievement-uncompleted-card',
  imports: [RouterLink, LucideLock],
  templateUrl: './achievement-uncompleted-card.html',
  styleUrls: ['./achievement-uncompleted-card.css','../../../shared/styles/accesibility.css'],
})
export class AchievementUncompletedCard {
  @Input() achievement!:Achievement;

  getAchievementOrigin(achievement: Achievement): string {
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

