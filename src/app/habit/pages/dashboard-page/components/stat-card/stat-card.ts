import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Target } from 'lucide-angular/src/icons';
import { CircleCheckBig } from 'lucide-angular/src/icons';


@Component({
  selector: 'app-stat-card',
  imports: [LucideAngularModule, NgClass],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css',
})
export class StatCard {
  title=input.required<string>();
  statName=input.required<string>();
  icon=''; //r.data?.['icon'] ? ICONS_MAP[r.data['icon']] : undefined
  stat=input.required<number>();
}
