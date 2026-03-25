import { Component, input, output } from '@angular/core';
import { Achievement } from '../../../interfaces/achievement';

@Component({
  selector: 'app-achievement-modal',
  imports: [],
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
