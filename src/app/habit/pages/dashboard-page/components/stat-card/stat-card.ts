import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import { LucideDynamicIcon, LucideIcon, LucideIconInput } from '@lucide/angular';
import { STATS_ICONS } from '@utils/lucide-icons-stats';


@Component({
  selector: 'app-stat-card',
  imports: [NgClass, LucideDynamicIcon],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css',
})
export class StatCard {
  title=input.required<string>();
  statName=input.required<string>();
  icon=input.required<LucideIconInput>();
  stat=input.required<number>();
}
