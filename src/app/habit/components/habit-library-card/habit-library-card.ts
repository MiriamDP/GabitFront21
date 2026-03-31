import { Component, input, output } from '@angular/core';
import { HabitLibrary } from '../../interfaces/habit';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { PluralPipe } from '@shared/pipes/plural-pipe';

@Component({
  selector: 'app-habit-library-card',
  imports: [RouterLink, DatePipe, PluralPipe],
  templateUrl: './habit-library-card.html',
  styleUrl: './habit-library-card.css',
})
export class HabitLibraryCard {
  habit=input.required<HabitLibrary>()
  action=output<{action:string,id: number}>();
  origin=input.required<string>();


  deleteHabit(){
    this.action.emit({action:'delete',id:this.habit().idHabit})
  }
  
  restartHabit(){
    this.action.emit({action:'restart',id:this.habit().idHabit})
  }
  
  pauseHabit(){
    this.action.emit({action:'pause',id:this.habit().idHabit})
  }

  show(){
    console.log('Habito: ',this.habit());
    console.log('Origen:',this.origin());
  }

}
