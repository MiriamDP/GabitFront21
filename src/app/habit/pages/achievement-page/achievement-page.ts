import { Component, inject, signal } from '@angular/core';
import { AchievementService } from '../../services/achievement-service';
import { Achievement } from '../../interfaces/achievement';
import { rxResource } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { AchievementCard } from '../../components/achievement-card/achievement-card';
import { AchievementUncompletedCard } from '../../components/achievement-uncompleted-card/achievement-uncompleted-card';
import { EmptyState } from '@shared/components/empty-state/empty-state';

@Component({
  selector: 'app-achievement-page',
  imports: [LoadSpinner,AchievementCard,AchievementUncompletedCard,EmptyState],
  templateUrl: './achievement-page.html',
  styleUrl: './achievement-page.css',
})
export class AchievementPage {
  private achievementSvc=inject(AchievementService);
  achivementsResource=rxResource({
    stream: ()=>this.achievementSvc.getAchievements()
  });

  console(){
    console.log(this.achivementsResource.value()?.uncompleted);
  }


}
