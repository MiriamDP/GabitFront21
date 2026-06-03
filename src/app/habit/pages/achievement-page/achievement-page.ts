import { Component, effect, inject, linkedSignal, signal } from '@angular/core';
import { AchievementService } from '../../services/achievement-service';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { AchievementCard } from '../../components/achievement-card/achievement-card';
import { AchievementUncompletedCard } from '../../components/achievement-uncompleted-card/achievement-uncompleted-card';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Router, ActivatedRoute } from '@angular/router';
import { FilterButtons } from '../../components/filter-buttons/filter-buttons';
import { ButtonNavFilter } from '@shared/interfaces/button-nav-filter';
import {LucideMedal, LucideWaypoints } from '@lucide/angular';
import { ErrorState } from "@shared/components/error-state/error-state";
import { map, tap } from 'rxjs';
import { Pagination } from "@shared/components/pagination/pagination";

@Component({
  selector: 'app-achievement-page',
  imports: [LoadSpinner, AchievementCard, AchievementUncompletedCard, EmptyState, FilterButtons, ErrorState, Pagination],
  templateUrl: './achievement-page.html',
  styleUrls: ['../../../shared/styles/page-style-layout.css'] 
})
export class AchievementPage {
  private achievementSvc=inject(AchievementService);
  private router=inject(Router);
  private activatedRoute=inject(ActivatedRoute);
  filterParam=this.activatedRoute.snapshot.queryParamMap.get('filter')??'achieved';
  filterAchievement=linkedSignal(()=>this.filterParam);
  refresh=signal(0);

  navigateEffect=effect(()=>{
      this.router.navigate(['/my-gabit/achievements'],{queryParams:{filter: this.filterAchievement(), page: this.currentPage()}})
  });

  achivementsResource=rxResource({
    params:()=>({filter: this.filterAchievement(), refresh: this.refresh(), page: this.currentPage()}),
    stream: ({params})=>{
      this.router.navigate(['/my-gabit/achievements'],{queryParams:{filter: params.filter, page: params.page}})
      return this.achievementSvc.getAchievements(params).pipe(
        tap(resp=>console.log(resp)),
        tap(resp=>this.totalPages.set(resp.meta.last_page))
      );
    }
  });
  totalPages = signal(0);
  currentPageParam = toSignal(this.activatedRoute.queryParamMap.pipe(
    map(params => (params.get('page') ? +params.get('page')! : 1)),
    map(page => isNaN(page) ? 1 : page),
  ), {
    initialValue: 1
  });
  currentPage=linkedSignal(()=>this.currentPageParam());
  
  buttons: ButtonNavFilter[]=[
    {
      query: "achieved",
      title: "Conseguidos",
      icon: LucideMedal
    },
    {
      query: "not-achieved",
      title: "Por conseguir",
      icon: LucideWaypoints
    },
  ]

      onPageChange(page: number) {
      let params = { page: page };

      this.router.navigate([], {
        queryParams: params,
      });
  
    }

    onFilterChange(filter:string){
      this.currentPage.set(1);
      this.filterAchievement.set(filter);
      // this.router.navigate(['/my-gabit/achivements',{
      //   queryParams:{
      //     filter:filter,
      //     page:1
      //   }
      // }]);
    }
}
