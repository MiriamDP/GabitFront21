import { Component, effect, inject, linkedSignal, signal } from '@angular/core';
import { FilterButtons } from '../../components/filter-buttons/filter-buttons';
import { HabitService } from '../../services/habit-service';
import { ActivatedRoute, Router } from '@angular/router';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { map, Observable, of, tap } from 'rxjs';
import { LoadSpinner } from "@shared/components/load-spinner/load-spinner";
import { HabitLibraryCard } from '../../components/habit-library-card/habit-library-card';
import { ModalDeleteConfirmation } from '@shared/components/modal-delete-confirmation/modal-delete-confirmation';
import { EmptyState } from "@shared/components/empty-state/empty-state";
import { MessageResult } from '@shared/components/message-result/message-result';
import { LucideBookmarkCheck, LucideBookUser, LucidePause } from '@lucide/angular';
import { ButtonNavFilter } from '@shared/interfaces/button-nav-filter';
import { ErrorState } from "@shared/components/error-state/error-state";
import { Pagination } from "@shared/components/pagination/pagination";

@Component({
  selector: 'app-library-page',
  imports: [FilterButtons, LoadSpinner, HabitLibraryCard, ModalDeleteConfirmation, EmptyState, MessageResult, ErrorState, Pagination],
  templateUrl: './library-page.html',
  styleUrls: ['../../../shared/styles/page-style-layout.css']
})
export class LibraryPage {
  private habitSvc = inject(HabitService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  filterParam = this.activatedRoute.snapshot.queryParamMap.get('filter') ?? 'created';
  searchHabit = linkedSignal(() => this.filterParam);
  refresh = signal(0);
  showModal = signal(false);
  habitTitle = signal('');
  idHabitToDelete = signal(-1);
  message = signal('');
  totalPages = signal(0);


  navigateEffect = effect(() => {

    this.router.navigate(['/my-gabit/library'], { queryParams: { filter: this.searchHabit(), page: this.currentPage() } })

  })

  buttons: ButtonNavFilter[] = [
    {
      query: "created",
      title: "Creados",
      icon: LucideBookUser
    },
    {
      query: "completed",
      title: "Completados",
      icon: LucideBookmarkCheck
    },
    {
      query: "paused",
      title: "Pausados",
      icon: LucidePause,

    },
  ]
  
  habitsResource = rxResource({
    params: () => ({ filter: this.searchHabit(), refresh: this.refresh(), page: this.currentPage() }),
    stream: ({ params }) => {
      
      if (!params.filter) return of({ habits: [], pages: 0, total: 0 });
      this.router.navigate(['/my-gabit/library'], { queryParams: { filter: params.filter, page: params.page } })
      return this.habitSvc.getUserHabitsLibrary(params).pipe(
        tap(resp=>console.log(resp)),
        tap(resp => this.totalPages.set(resp.pages))
      );
    }
  })
  
  currentPageParam = toSignal(this.activatedRoute.queryParamMap.pipe(
    map(params => (params.get('page') ? +params.get('page')! : 1)),
    map(page => isNaN(page) ? 1 : page),
  ), {
    initialValue: 1
  });
  currentPage=linkedSignal(()=>this.currentPageParam());

  changeHabit(actionData: any) {
    let action$: Observable<any> | undefined;
    switch (actionData.action) {
      case 'delete': {
        if (this.showModal() === false) {
          this.idHabitToDelete.set(actionData.id);
          this.showModal.set(true);
          const habit = this.habitsResource.value()?.habits?.find(h => h.idHabit === actionData.id)
          this.habitTitle.set('¿Estas seguro que quieres borrar el habito: ' + (habit?.name ?? '') + '?');
        } else {
          action$ = this.habitSvc.deleteHabit(actionData.id);
        }
        break;
      }
      case 'restart': action$ = this.habitSvc.restartHabit(actionData.id); break;
      case 'pause': action$ = this.habitSvc.leaveHabit(actionData.id); break;
    }
    if (action$) {
      action$?.subscribe(() => {
        this.showModal.set(false);

        if (
          actionData.action === 'delete' &&
          this.habitsResource.value()?.habits.length === 1 &&
          this.currentPage() > 1
        ) {

          this.router.navigate([], {
            queryParams: {
              page: this.currentPage() - 1,
              filter: this.searchHabit()
            }
          });

        } else {

          this.refresh.update(value => value + 1);

        }


        if (actionData.action === 'delete') {
          this.message.set('Se ha borrado correctamente el hábito');
          setTimeout(() => {
            this.message.set('');
          }, 3000)
        }
        this.refresh.update(value => value + 1);
        if (actionData.action === 'pause') {
          this.message.set('Se ha pausado correctamente el hábito');
          setTimeout(() => {
            this.message.set('');
          }, 3000)
        }
        if (actionData.action === 'restart') {
          this.message.set('Se ha reanudado correctamente el hábito');
          setTimeout(() => {
            this.message.set('');
          }, 3000)
        }
      })
    }
  }

  closeModal(show: boolean) {
    this.showModal.set(show);
  }

  deleteConfirm(id: number | boolean) {
    if (typeof id === "number") {
      const actionData = {
        action: "delete",
        id: id,
      }
      this.changeHabit(actionData);
    }
  }

  onPageChange(page: number) {
    let params = { page: page };

    this.router.navigate([], {
      queryParams: params,
    });

  }

  onFilterChange(filter: string){
    this.searchHabit.set(filter);
    this.currentPage.set(1);
  }

}
