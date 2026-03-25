import { Component, inject } from '@angular/core';
import { HabitDescription } from "../../components/habit-description/habit-description";
import { HabitLevels } from "../../components/habit-levels/habit-levels";
import { HabitLevelProgress } from '../../components/habit-level-progress/habit-level-progress';
import { HabitService } from '../../services/habit-service';
import { ActivatedRoute, Router } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { of, tap } from 'rxjs';
import { LoadSpinner } from "@shared/components/load-spinner/load-spinner";
import { JsonPipe } from '@angular/common';
import { HabitProgressService } from '../../services/habit-progress-service';
import { MissionsLevel } from '../../components/missions-level/missions-level';
import { LevelUpModal } from '../../components/level-up-modal/level-up-modal';

@Component({
  selector: 'app-habit-detail-page',
  imports: [HabitDescription, HabitLevels, HabitLevelProgress, LoadSpinner, MissionsLevel, LevelUpModal],
  templateUrl: './habit-detail-page.html',
  styleUrl: './habit-detail-page.css',
})
export class HabitDetailPage {
  private habitSvc=inject(HabitService);
  private activatedRoute=inject(ActivatedRoute);
  private router=inject(Router);
  private habitProgresSvc=inject(HabitProgressService);
  showModal=this.habitProgresSvc.showModal;
  currentLevel=this.habitProgresSvc.currentLevel;

  habitResource=rxResource({
    params:()=>{
      const id=this.activatedRoute.snapshot.paramMap.get('id') ?? '';
      return {id: id};
    },
    stream:({params})=>{
      if(params.id==='') return of(null); //aqui hariamos la navegacion a la pagina de error
      return this.habitSvc.getHabitById(params.id).pipe(
        tap(habit=>{
          this.habitProgresSvc.levels.set(habit.levels);
          this.habitProgresSvc.currentLevel.set(habit.current_level);
          const currentLevel=habit.levels.find(l=>l.levelNumber===habit.current_level)!;
          this.habitProgresSvc.levelSelected.set(currentLevel);
        })
      );
    }
  });

  closeModal(){
    this.habitProgresSvc.closeModal();
  }

}
