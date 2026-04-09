import { Component, Input, output } from '@angular/core';

@Component({
  selector: 'app-level-up-modal',
  imports: [],
  templateUrl: './level-up-modal.html',
  styleUrl: './level-up-modal.css',
})
export class LevelUpModal {
  @Input() newLevel: number = 0;
  close = output();

  onClose(): void {
    this.close.emit();
  }
}
