import { Component, effect, inject, signal } from '@angular/core';
import { AuthService } from '@auth/services/auth-service';
import { Greeting } from '../../components/greeting/greeting';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StatCard } from "./components/stat-card/stat-card";
import { HabitService } from '../../services/habit-service';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { HabitProgressCard } from '../../components/habit-progress-card/habit-progress-card';
import { HabitCounterPipe } from '@shared/pipes/habit-counter-pipe';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { STATS_ICONS } from '@utils/lucide-icons-stats';
import { CreateHabitButton } from "../../components/create-habit-button/create-habit-button";
import { ErrorState } from "@shared/components/error-state/error-state";
import { EmptyState } from "@shared/components/empty-state/empty-state";
import { Pagination } from "@shared/components/pagination/pagination";
import { map, tap } from 'rxjs';
import { Params } from '@shared/interfaces/params';
import { Filter } from '@shared/interfaces/filter';
import { SearchBar } from "@shared/components/search-bar/search-bar";

@Component({
  selector: 'app-dashboard-page',
  imports: [Greeting, FormsModule, StatCard, HabitCounterPipe, LoadSpinner, CreateHabitButton, ErrorState, EmptyState, Pagination, SearchBar, HabitProgressCard],
  templateUrl: './dashboard-page.html',
  styleUrls: ['./dashboard-page.css','../../../shared/styles/page-style-layout.css','../../../shared/styles/accesibility.css'],
})
export class DashboardPage {
  private authSvc = inject(AuthService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private habitSvc = inject(HabitService);

  currentPageParam = toSignal(this.activatedRoute.queryParamMap.pipe(
    map(params => (params.get('page') ? +params.get('page')! : 1)),
    map(page => isNaN(page) ? 1 : page),
  ), {
    initialValue: 1
  });
  totalPages = signal(0);

  searchUrlParam = toSignal(this.activatedRoute.queryParamMap.pipe(
    map(params => (params.get('search') ?? ''))
  ), {
    initialValue: ''
  });

  navigateEffect=effect(()=>{
      this.router.navigate(['/my-gabit/dashboard'],{queryParams:{page: this.currentPageParam(),search: this.searchUrlParam()||null}});
  });

  search=signal('');
  filters = signal<Filter>({});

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
    params: () => ({ page: this.currentPageParam(), search: this.searchUrlParam()}),
    stream: ({ params }) => {
      return this.habitSvc.getUserHabitsFiltered(params).pipe(
        tap(resp => this.totalPages.set(resp.pages))
      ) 
    }
  });

  searchFilter(search: string) {
    this.search.set(search);
    this.totalPages.set(0);
    this.onPageChange(1);
  }

  onPageChange(page: number) {
    let params: Params = { page: page };
    if (this.search() !== '') {
      params = { ...params, search: this.search() };
    }
    if (this.filters()?.categories?.length !== 0) {
      params = { ...params, categories: this.filters()?.categories };
    }
    this.router.navigate([], {
      queryParams: params,
    });

  }
}