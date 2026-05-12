import { Component, input, output } from '@angular/core';
import { Achievement } from '../../../interfaces/achievement';
import { LucideTrophy, LucideDynamicIcon } from '@lucide/angular';

@Component({
  selector: 'app-achievement-modal',
  imports: [LucideTrophy, LucideDynamicIcon],
  templateUrl: './achievement-modal.html',
  styleUrl: './achievement-modal.css',
})
export class AchievementModal {
  achievements=input<Achievement[]>();
  close = output();

  onClose(): void {
    this.close.emit();
  }
}