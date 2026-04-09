import { Component, inject, input } from '@angular/core';
import { ComunityHabitCard } from "../../components/comunity-habit-card/comunity-habit-card";
import { HabitService } from '../../services/habit-service';
import { Habit } from '../../interfaces/habit';
import { rxResource } from '@angular/core/rxjs-interop';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { EmptyState } from '@shared/components/empty-state/empty-state';

@Component({
  selector: 'app-community-page',
  imports: [ComunityHabitCard, LoadSpinner, EmptyState],
  templateUrl: './community-page.html',
  styleUrl: './community-page.css',
})
export class CommunityPage {

  private habitSvc=inject(HabitService);

  habitsResource=rxResource({
    stream: ()=>this.habitSvc.getAllPublicHabits()
  });
}
