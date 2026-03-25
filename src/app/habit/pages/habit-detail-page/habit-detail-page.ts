import { Component, inject, signal } from '@angular/core';
import { HabitDescription } from "../../components/habit-description/habit-description";
import { HabitLevels } from "../../components/habit-levels/habit-levels";
import { HabitLevelProgress } from '../../components/habit-level-progress/habit-level-progress';
import { HabitService } from '../../services/habit-service';
import { ActivatedRoute, Router } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { of, tap } from 'rxjs';
import { LoadSpinner } from "@shared/components/load-spinner/load-spinner";
import { HabitProgressService } from '../../services/habit-progress-service';
import { MissionsLevel } from '../../components/missions-level/missions-level';
import { LevelUpModal } from '../../components/level-up-modal/level-up-modal';
import { Achievement } from '../../interfaces/achievement';
import { AchievementModal } from '../../components/achievement-modal/achievement-modal';
import { Level } from '../../interfaces/habit';

@Component({
  selector: 'app-habit-detail-page',
  imports: [HabitDescription, HabitLevels, HabitLevelProgress, LoadSpinner, MissionsLevel, LevelUpModal, AchievementModal],
  templateUrl: './habit-detail-page.html',
  styleUrl: './habit-detail-page.css',
})
export class HabitDetailPage {
  private habitSvc=inject(HabitService);
  private activatedRoute=inject(ActivatedRoute);
  private router=inject(Router);
  private habitProgresSvc=inject(HabitProgressService);
  showModal=this.habitProgresSvc.showModal;
  showAchievementModal=signal(false);
  currentLevel=this.habitProgresSvc.currentLevel;
  achievements=this.habitProgresSvc.achievements;

  habitResource=rxResource({
    params:()=>{
      const id=this.activatedRoute.snapshot.paramMap.get('id') ?? '';
      return {id: id};
    },
    stream:({params})=>{
      if(params.id==='') return of(null); //aqui hariamos la navegacion a la pagina de error
      return this.habitSvc.getHabitById(params.id).pipe(
        tap(habit=>{
          console.log('nivel actual');
          console.log(habit.current_level);
          this.habitProgresSvc.levels.set(habit.levels);
          let currentLevel:Level;
          if(habit.current_level>habit.levels.length){
            this.habitProgresSvc.currentLevel.set(habit.current_level);
            currentLevel=habit.levels.find(l=>l.levelNumber===habit.current_level-1)!;
          }else{
            this.habitProgresSvc.currentLevel.set(habit.current_level);
            currentLevel=habit.levels.find(l=>l.levelNumber===habit.current_level)!;
          }
          this.habitProgresSvc.levelSelected.set(currentLevel);
        })
      );
    }
  });

  closeModal(){
    this.habitProgresSvc.closeModal();
  }

  closeAchivementModal(){
    this.showAchievementModal.set(false);
  }

  openAchievementModal(show: boolean){
    this.showAchievementModal.set(show);
  }
}
