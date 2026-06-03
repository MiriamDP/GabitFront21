import { Component, effect, inject, linkedSignal, signal } from '@angular/core';
import { ComunityHabitCard } from "../../components/comunity-habit-card/comunity-habit-card";
import { HabitService } from '../../services/habit-service';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ErrorState } from '@shared/components/error-state/error-state';
import { Pagination } from "@shared/components/pagination/pagination";
import { ActivatedRoute, Router } from '@angular/router';
import { map, tap } from 'rxjs';
import { SearchBar } from "@shared/components/search-bar/search-bar";
import { Params } from '@shared/interfaces/params';
import { LucideSlidersVertical } from "@lucide/angular";
import { FilterSidePanel } from '@shared/components/filter-side-panel/filter-side-panel';
import { Filter } from '@shared/interfaces/filter';

@Component({
  selector: 'app-community-page',
  imports: [ComunityHabitCard, LoadSpinner, EmptyState, ErrorState, Pagination, SearchBar, LucideSlidersVertical, FilterSidePanel],
  templateUrl: './community-page.html',
  styleUrls: ['./community-page.css', '../../../shared/styles/page-style-layout.css', '../../../shared/styles/accesibility.css']

})
export class CommunityPage {

  private habitSvc = inject(HabitService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  currentPageParam = toSignal(this.activatedRoute.queryParamMap.pipe(
    map(params => (params.get('page') ? +params.get('page')! : 1)),
    map(page => isNaN(page) ? 1 : page),
  ), {
    initialValue: 1
  });
  currentPage=linkedSignal(()=>this.currentPageParam());

  navigateEffect=effect(()=>{
      this.router.navigate(['/my-gabit/community'],{queryParams:{page: this.currentPage()}})
  });

  searchUrlParam = toSignal(this.activatedRoute.queryParamMap.pipe(
    map(params => (params.get('search') ?? ''))
  ), {
    initialValue: ''
  });

  filters = signal<Filter>({}); //tiene que estar aqui porque se necesita para el categorierUrlParam

  categoriesUrlParam = toSignal(this.activatedRoute.queryParamMap.pipe(
    map(params => {
      const categories = params.getAll('categories');
      return categories.map(Number);
    }),
    tap(resp => {
      this.filters.update(prev => ({
        ...prev,
        categories: resp ?? []
      }));
    })
  ), {
    initialValue: []
  });

  search = signal('');
  totalPages = signal(0);
  showFilter = signal(false);

  habitsResource = rxResource({
    params: () => ({ page: this.currentPage(), search: this.searchUrlParam(), categories: this.categoriesUrlParam() ?? [], owner: this.filters()?.owner ?? false, subscription: this.filters()?.subscription ?? 'not-subscribed' }),

    stream: ({ params }) => {
      return this.habitSvc.getAllPublicHabits(params).pipe(
        tap(resp => this.totalPages.set(resp.pages))
      )
    }
  });

  onPageChange(page: number) {
    let params: Params = { page: page };
    if (this.search() !== '') {
      params = { ...params, search: this.search() };
    }
    if (this.filters()?.categories?.length !== 0) {
      params = { ...params, categories: this.filters()?.categories };
    }
    if (this.filters()?.owner) {
      params = { ...params, owner: this.filters()?.owner };
    }
    if (this.filters()?.subscription) {
      params = { ...params, subscription: this.filters()?.subscription };
    }
    this.router.navigate([], {
      queryParams: params,
    });

  }

  searchFilter(search: string) {
    this.search.set(search);
    this.totalPages.set(0);
    this.onPageChange(1);
  }

  toggleFilter() {
    this.showFilter.set(!this.showFilter());
  }

  filtersSelected(filters: Filter) {
    this.filters.set(filters);
    this.totalPages.set(0);
    this.onPageChange(1);
  }
}
