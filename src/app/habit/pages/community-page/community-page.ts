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
import { map, tap } from 'rxjs';
import { SearchBar } from "@shared/components/search-bar/search-bar";
import { Params } from '@shared/interfaces/params';

@Component({
  selector: 'app-community-page',
  imports: [ComunityHabitCard, LoadSpinner, EmptyState, ErrorState, Pagination, SearchBar],
  templateUrl: './community-page.html',
  styleUrls: ['../../../shared/styles/page-style-layout.css'] 

})
export class CommunityPage {

  private habitSvc=inject(HabitService);
  private router=inject(Router);
  private activatedRoute=inject(ActivatedRoute);
  currentPage = toSignal(this.activatedRoute.queryParamMap.pipe(
    map(params=>(params.get('page')? +params.get('page')!:1)),
    map(page => isNaN(page)?1:page),
    ),{
      initialValue: 1
    });
  search=signal('');
  totalPages=signal(0);

  habitsResource=rxResource({
    params:()=>({page: this.currentPage(), search: this.search()}),

    stream: ({params})=>{return this.habitSvc.getAllPublicHabits(params).pipe(
      tap(resp=>this.totalPages.set(resp.pages))
    )}
  });

  onPageChange(page: number){
    let params:Params={page: page};
    if(this.search()!==''){
      params={...params,search: this.search()};
    }
    this.router.navigate([],{
      queryParams:params,
    });

  }

  searchFilter(search: string){
    this.search.set(search);
    this.totalPages.set(0);
    this.onPageChange(1);
  }
}
