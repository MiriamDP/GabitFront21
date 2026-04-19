import { Component, effect, inject, linkedSignal, Query, signal } from '@angular/core';
import { AchievementService } from '../../services/achievement-service';
import { Achievement } from '../../interfaces/achievement';
import { rxResource } from '@angular/core/rxjs-interop';
import { of, tap } from 'rxjs';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { AchievementCard } from '../../components/achievement-card/achievement-card';
import { AchievementUncompletedCard } from '../../components/achievement-uncompleted-card/achievement-uncompleted-card';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Router, ActivatedRoute } from '@angular/router';
import { FilterButtons } from '../../components/filter-buttons/filter-buttons';

@Component({
  selector: 'app-achievement-page',
  imports: [LoadSpinner,AchievementCard,AchievementUncompletedCard,EmptyState,FilterButtons],
  templateUrl: './achievement-page.html',
  styleUrl: './achievement-page.css',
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

  
  buttons=[
    {
      query: "achieved",
      title: "Logros conseguidos"
    },
    {
      query: "not-achieved",
      title: "Logros por conseguir"
    },
  ]

  console(){
    console.log(this.achivementsResource.value()?.uncompleted);
  }


}
