import { Component, effect, inject, linkedSignal, signal } from '@angular/core';
import { FilterButtons } from '../../components/filter-buttons/filter-buttons';
import { HabitService } from '../../services/habit-service';
import { ActivatedRoute, Router } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { firstValueFrom, Observable, of } from 'rxjs';
import { LoadSpinner } from "@shared/components/load-spinner/load-spinner";
import { HabitLibraryCard } from '../../components/habit-library-card/habit-library-card';
import { ModalDeleteConfirmation } from '@shared/components/modal-delete-confirmation/modal-delete-confirmation';
import { EmptyState } from "@shared/components/empty-state/empty-state";
import { MessageResult } from '@shared/components/message-result/message-result';
import { LucideBookmarkCheck, LucideBookUser, LucidePause } from '@lucide/angular';
import { ButtonNavFilter } from '@shared/interfaces/button-nav-filter';
import { ErrorState } from "@shared/components/error-state/error-state";

@Component({
  selector: 'app-library-page',
  imports: [FilterButtons, LoadSpinner, HabitLibraryCard, ModalDeleteConfirmation, EmptyState, MessageResult, ErrorState],
  templateUrl: './library-page.html',
  styleUrls: ['../../../shared/styles/page-style-layout.css'] 
})
export class LibraryPage {
  private habitSvc=inject(HabitService);
  private router=inject(Router);
  private activatedRoute=inject(ActivatedRoute);
  filterParam=this.activatedRoute.snapshot.queryParamMap.get('filter')??'created';
  searchHabit=linkedSignal(()=>this.filterParam);
  refresh=signal(0);
  showModal=signal(false);
  habitTitle=signal('');
  idHabitToDelete=signal(-1);
  message=signal('');

  navigateEffect=effect(()=>{
    
      this.router.navigate(['/my-gabit/library'],{queryParams:{filter: this.searchHabit()}})

  })

  buttons:ButtonNavFilter[]=[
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

  habitsResource=rxResource({
    params:()=>({query: this.searchHabit(), refresh: this.refresh()}),
    stream:({params})=>{
      if(!params.query) return of([]);
      this.router.navigate(['/my-gabit/library'],{queryParams:{query: params.query}})
      return this.habitSvc.getHabitsByFilter(params.query);
      // return this.habitSvc.getUserCreatedHabits()
    }
  })

  changeHabit(actionData: any){
    let action$:Observable<any>|undefined;
    switch(actionData.action){
      case 'delete': {
        if(this.showModal()===false){
          this.idHabitToDelete.set(actionData.id);
          this.showModal.set(true);
          const habit=this.habitsResource.value()?.find(h=>h.idHabit===actionData.id)
          this.habitTitle.set('¿Estas seguro que quieres borrar el habito: '+(habit?.name??'')+'?');
        }else{
          action$=this.habitSvc.deleteHabit(actionData.id);
        }
        break;}
        case 'restart': action$=this.habitSvc.restartHabit(actionData.id);break;
        case 'pause': action$=this.habitSvc.leaveHabit(actionData.id);break;
      }
      if(action$){
        action$?.subscribe(()=>{
        this.showModal.set(false);
        this.refresh.update(value=>value+1);
        if(actionData.action==='delete'){
          this.message.set('Se ha borrado correctamente el habito');
          setTimeout(()=>{
            this.message.set('');
          },3000)
        }
        if(actionData.action==='pause'){
          this.message.set('Se ha pausado correctamente el habito');
          setTimeout(()=>{
            this.message.set('');
          },3000)
        }
      })
    }
  }

  closeModal(show:boolean){
    this.showModal.set(show);
  }

  deleteConfirm(id: number|boolean){
    if(typeof id==="number"){
      const actionData={
        action: "delete",
        id: id,
      }
      this.changeHabit(actionData);
    }
  }

}
