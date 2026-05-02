import { Component, computed, Input, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Habit, HabitDetail } from '../../interfaces/habit';
import { LucideChevronLeft, LucideDynamicIcon, LucideCirclePlay, LucidePause, LucideSquarePen } from "@lucide/angular";
import { ICONS_AVAILABLE } from '@utils/lucide-icons-availables';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-habit-description',
  imports: [RouterLink, LucideChevronLeft, LucideDynamicIcon, LucideCirclePlay, LucidePause, LucideSquarePen, JsonPipe ],
  templateUrl: './habit-description.html',
  styleUrl: './habit-description.css',
})
export class HabitDescription {
  habit=input.required<HabitDetail|Habit>();
  @Input() url:string='my-gabit/dashboard';
  @Input() btnLabel: string='al Dashboard';
  categoryIcon=computed(()=>{
    const category=this.habit().category;
    return ICONS_AVAILABLE[category?.icon as string];
  })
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