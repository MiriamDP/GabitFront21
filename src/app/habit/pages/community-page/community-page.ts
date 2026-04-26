import { Component, effect, inject, input, signal } from '@angular/core';
import { ComunityHabitCard } from "../../components/comunity-habit-card/comunity-habit-card";
import { HabitService } from '../../services/habit-service';
import { Habit } from '../../interfaces/habit';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ErrorState } from '@shared/components/error-state/error-state';
import { Pagination } from "@shared/components/pagination/pagination";
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-community-page',
  imports: [ComunityHabitCard, LoadSpinner, EmptyState, ErrorState, Pagination],
  templateUrl: './community-page.html',
  styleUrls: ['../../../shared/styles/page-style-layout.css'] 

})
export class CommunityPage {

  private habitSvc=inject(HabitService);
  private router=inject(Router);
  private activatedRoute=inject(ActivatedRoute);
  currentPage = toSignal(this.activatedRoute.queryParamMap.pipe(
    map(params=>(params.get('page')? +params.get('page')!:1)),
    map(page => isNaN(page)?1:page)
    ),{
      initialValue: 1
    });

  habitsResource=rxResource({
    params:()=>({page: this.currentPage()}),

    stream: ({params})=>this.habitSvc.getAllPublicHabits(params.page)
  });

  onPageChange(page: number){
    // this.currentPage.set(page);
    this.router.navigate([],{
      queryParams:{page},
      queryParamsHandling: 'merge'
    });

    //recarga de datos
  }
}
