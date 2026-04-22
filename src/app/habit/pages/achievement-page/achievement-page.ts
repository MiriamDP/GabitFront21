import { Component, effect, inject, linkedSignal, Query, signal } from '@angular/core';
import { AchievementService } from '../../services/achievement-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { AchievementCard } from '../../components/achievement-card/achievement-card';
import { AchievementUncompletedCard } from '../../components/achievement-uncompleted-card/achievement-uncompleted-card';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Router, ActivatedRoute } from '@angular/router';
import { FilterButtons } from '../../components/filter-buttons/filter-buttons';
import { ButtonNavFilter } from '@shared/interfaces/button-nav-filter';
import {LucideMedal, LucideWaypoints } from '@lucide/angular';
import { ErrorState } from "@shared/components/error-state/error-state";

@Component({
  selector: 'app-achievement-page',
  imports: [LoadSpinner, AchievementCard, AchievementUncompletedCard, EmptyState, FilterButtons, ErrorState],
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
      this.router.navigate(['/my-gabit/achievements'],{queryParams:{filter: this.filterAchievement()}})
  });

  achivementsResource=rxResource({
    params:()=>({query: this.filterAchievement(), refresh: this.refresh()}),
    stream: ({params})=>{
      this.router.navigate(['/my-gabit/achievements'],{queryParams:{query: params.query}})
      return this.achievementSvc.getAchievements();
    }
  });

  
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

  console(){
    console.log(this.achivementsResource.value()?.uncompleted);
  }


}
