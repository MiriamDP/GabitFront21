import { Component, computed, inject, signal } from '@angular/core';
import { AuthService } from '@auth/services/auth-service';
import { Greeting } from '../../components/greeting/greeting';
import { RouterLink } from '@angular/router';
import { StatCard } from "./components/stat-card/stat-card";
import { HabitService } from '../../services/habit-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { HabitProgressCard } from '../../components/habit-progress-card/habit-progress-card';
import { HabitCounterPipe } from '@shared/pipes/habit-counter-pipe';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { STATS_ICONS } from '@utils/lucide-icons-stats';
import { CreateHabitButton } from "../../components/create-habit-button/create-habit-button";
import { ErrorState } from "@shared/components/error-state/error-state";


@Component({
  selector: 'app-dashboard-page',
  imports: [Greeting, RouterLink, StatCard, HabitProgressCard, HabitCounterPipe, LoadSpinner, CreateHabitButton, ErrorState],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
})
export class DashboardPage {
  private authSvc=inject(AuthService);
  private habitSvc=inject(HabitService);
  username=this.authSvc.user()?.username || 'usuario';
  icons=STATS_ICONS;
  
  statsResource=rxResource({
    stream: ()=>this.habitSvc.getUserStats()
  });

  habitsResource=rxResource({
    stream: ()=>this.habitSvc.getUserHabits()
  });

}