import { Component, inject, input } from '@angular/core';
import { ComunityHabitCard } from "../../components/comunity-habit-card/comunity-habit-card";
import { HabitService } from '../../services/habit-service';
import { Habit } from '../../interfaces/habit';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-community-page',
  imports: [ComunityHabitCard],
  templateUrl: './community-page.html',
  styleUrl: './community-page.css',
})
export class CommunityPage {

  private habitSvc=inject(HabitService);

  habitsResource=rxResource({
    stream: ()=>this.habitSvc.getAllPublicHabits()
  });
}
