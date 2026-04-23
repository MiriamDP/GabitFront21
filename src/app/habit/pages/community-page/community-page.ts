import { Component, inject, input } from '@angular/core';
import { ComunityHabitCard } from "../../components/comunity-habit-card/comunity-habit-card";
import { HabitService } from '../../services/habit-service';
import { Habit } from '../../interfaces/habit';
import { rxResource } from '@angular/core/rxjs-interop';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ErrorState } from '@shared/components/error-state/error-state';

@Component({
  selector: 'app-community-page',
  imports: [ComunityHabitCard, LoadSpinner, EmptyState, ErrorState],
  templateUrl: './community-page.html',
  styleUrls: ['../../../shared/styles/page-style-layout.css'] 

})
export class CommunityPage {

  private habitSvc=inject(HabitService);

  habitsResource=rxResource({
    stream: ()=>this.habitSvc.getAllPublicHabits()
  });
}
