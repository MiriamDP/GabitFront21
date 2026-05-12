import { Component, computed, Input, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Habit, HabitDetail } from '../../interfaces/habit';
import { LucideChevronLeft, LucideDynamicIcon, LucideCirclePlay, LucidePause, LucideSquarePen } from "@lucide/angular";

@Component({
  selector: 'app-habit-description',
  imports: [RouterLink, LucideChevronLeft, LucideDynamicIcon, LucideCirclePlay, LucidePause, LucideSquarePen],
  templateUrl: './habit-description.html',
  styleUrl: './habit-description.css',
})
export class HabitDescription {
  habit=input.required<HabitDetail|Habit>();
  @Input() url:string='my-gabit/dashboard';
  @Input() btnLabel: string='al Dashboard';

  categoryIconName=computed(()=>{
    return this.habit().category?.icon ?? '';
  });

  @Input() suscribeButton: boolean=false;
  @Input() leaveButton: boolean=false;
  suscribe=output<number>();
  leave=output<number>();
  restart=output<number>();
  openModal=output<number>();

  isHabitDetail(habit: Habit|HabitDetail):habit is HabitDetail{
    return (habit as HabitDetail).subscription!==undefined;
  }

  get habitDetail():HabitDetail|null{
    return this.isHabitDetail(this.habit())? this.habit() as HabitDetail:null;
  }

  openEdit(){
    this.openModal.emit(1);
  }

}