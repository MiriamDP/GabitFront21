import { Component, computed, inject, signal } from '@angular/core';
import { AuthService } from '@auth/services/auth-service';
import { Greeting } from '../../components/greeting/greeting';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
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
  imports: [Greeting, RouterLink, FormsModule, StatCard, HabitProgressCard, HabitCounterPipe, LoadSpinner, CreateHabitButton, ErrorState],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
})
export class DashboardPage {
  private authSvc = inject(AuthService);
  private habitSvc = inject(HabitService);
  username = this.authSvc.user()?.username || 'usuario';
  icons = STATS_ICONS;

  // Estado del buscador y paginación
  searchTerm = signal('');
  currentPage = signal(1);
  readonly pageSize = 6;

  statsResource = rxResource({
    stream: () => this.habitSvc.getUserStats()
  });

  habitsResource = rxResource({
    stream: () => this.habitSvc.getUserHabits()
  });

  // Hábitos filtrados por el término de búsqueda
  filteredHabits = computed(() => {
    const habits = this.habitsResource.value() ?? [];
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return habits;
    return habits.filter(h => h.name.toLowerCase().includes(term));
  });

  // Hábitos de la página actual
  paginatedHabits = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredHabits().slice(start, start + this.pageSize);
  });

  totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredHabits().length / this.pageSize))
  );

  pages = computed(() =>
    Array.from({ length: this.totalPages() }, (_, i) => i + 1)
  );

  onSearchChange(term: string) {
    this.searchTerm.set(term);
    this.currentPage.set(1); 
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
  }

  nextPage() { this.goToPage(this.currentPage() + 1); }
  prevPage() { this.goToPage(this.currentPage() - 1); }
}