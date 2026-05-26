import { Component, effect, inject, input, output, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { HabitService } from 'src/app/habit/services/habit-service';
import { LucideDynamicIcon, LucideSquareX } from "@lucide/angular";
import { Filter, SubscriptionFilter } from '@shared/interfaces/filter';
import { LoadSpinner } from "../load-spinner/load-spinner";

@Component({
  selector: 'app-filter-side-panel',
  imports: [LucideSquareX, LucideDynamicIcon, LoadSpinner],
  templateUrl: './filter-side-panel.html',
  styleUrls: ['./filter-side-panel.css','../../../shared/styles/accesibility.css'],
})
export class FilterSidePanel {
  private habitSvc=inject(HabitService);

  open=input.required<boolean>();
  closePanel=output<boolean>();
  filters=output<Filter>();
  filtersSeleted=input<Filter>({});
  selectedCategories:number[]=[];
  owner=signal<boolean>(false);
  subscription=signal<SubscriptionFilter>('not-subscribed');

  filtersEffect=effect(()=>{
    console.log(this.filtersSeleted());
    const categories=this.filtersSeleted()?.categories ?? [];
    this.owner.set(this.filtersSeleted()?.owner??false);
    this.subscription.set(this.filtersSeleted()?.subscription??'not-subscribed');
    this.selectedCategories=[...categories];
  })


  categoriesResource=rxResource({
    stream:()=>{
      if(this.habitSvc.categoriesCache().length===0){
        return this.habitSvc.getCategories();
      }else{
        return of(this.habitSvc.categoriesCache());
      }
    }
  });

  close(){
    this.closePanel.emit(true);
  }

  onCategoryChange(event:any){
    const value=Number(event.target.value);
    if(event.target.checked){
      this.selectedCategories.push(value);
    }else{
      this.selectedCategories=this.selectedCategories.filter(c=>c!==value);
    }

  }

  onOwnerChange(event:any){
    const checked = (event.target as HTMLInputElement).checked;
    this.owner.set(checked);
  }
  
  onSubscriptionChange(event:any){
    const value = (event.target as HTMLInputElement).value as SubscriptionFilter;
    this.subscription.set(value);

  }

  apply(){
    this.filters.emit({
      categories: this.selectedCategories,
      owner: this.owner(),
      subscription: this.subscription(),
    });
    this.close();
  }
}
