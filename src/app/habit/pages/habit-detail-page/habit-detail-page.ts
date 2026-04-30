import { Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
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
import { LevelUpModal } from '../../components/modal/level-up-modal/level-up-modal';
import { AchievementModal } from '../../components/modal/achievement-modal/achievement-modal';
import { Level } from '../../interfaces/habit';
import { ErrorState } from "@shared/components/error-state/error-state";
import { EditDescriptionHabit } from '../../components/modal/edit-description-habit/edit-description-habit';
import { EditMissionsHabit } from '../../components/modal/edit-missions-habit/edit-missions-habit';
import { EditLevelHabit } from "../../components/modal/edit-level-habit/edit-level-habit";

@Component({
  selector: 'app-habit-detail-page',
  imports: [HabitDescription, HabitLevels, HabitLevelProgress, LoadSpinner, MissionsLevel, LevelUpModal, AchievementModal, ErrorState, EditDescriptionHabit, EditMissionsHabit, EditLevelHabit],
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
  showModalEdit=signal(0);
  currentLevel=this.habitProgresSvc.currentLevel;
  achievements=this.habitProgresSvc.achievements;
  leaveBtn=signal(true);
  @ViewChild('carousel') carousel!:ElementRef<HTMLDivElement>;
  activeIndex=0;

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
          let currentLevel:Level;
          if(habit.current_level>habit.levels.length){
            this.habitProgresSvc.currentLevel.set(habit.current_level);
            currentLevel=habit.levels.find(l=>l.levelNumber===habit.current_level-1)!;
          }else{
            this.habitProgresSvc.currentLevel.set(habit.current_level);
            currentLevel=habit.levels.find(l=>l.levelNumber===habit.current_level)!;
          }
          this.habitProgresSvc.levelSelected.set(currentLevel);
          if(habit.subscription.leave_date!==null){
            this.leaveBtn.set(false);
          }else{
            this.leaveBtn.set(true);
          }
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

  leaveHabit(id: number){
    this.habitSvc.leaveHabit(id).subscribe({
      next:()=>{
        this.router.navigateByUrl('/my-gabit/dashboard');
      }
    })
  }

  restartHabit(id:number){
    this.habitSvc.restartHabit(id).subscribe(
      ()=>this.habitResource.reload())
  }

  onScroll(){
    const element=this.carousel.nativeElement;
    const scrollLeft=element.scrollLeft;
    const width=element.clientWidth;
    this.activeIndex=Math.round(scrollLeft/width);
  }
}
