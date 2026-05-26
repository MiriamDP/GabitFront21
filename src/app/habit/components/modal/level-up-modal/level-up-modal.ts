import { Component, Input, output } from '@angular/core';
import { LucideStar } from '@lucide/angular';

@Component({
  selector: 'app-level-up-modal',
  imports: [LucideStar],
  templateUrl: './level-up-modal.html',
  styleUrls: ['./level-up-modal.css','../../../../shared/styles/accesibility.css'],
})
export class LevelUpModal {
  @Input() newLevel: number = 0;
  close = output();

  onClose(): void {
    this.close.emit();
  }
}