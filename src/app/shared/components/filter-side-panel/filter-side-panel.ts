import { Component, effect, inject, input, output } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { HabitService } from 'src/app/habit/services/habit-service';
import { LucideDynamicIcon, LucideSquareX } from "@lucide/angular";
import { Filter } from '@shared/interfaces/filter';

@Component({
  selector: 'app-filter-side-panel',
  imports: [LucideSquareX,LucideDynamicIcon],
  templateUrl: './filter-side-panel.html',
  styleUrl: './filter-side-panel.css',
})
export class FilterSidePanel {
  private habitSvc=inject(HabitService);
  open=input.required<boolean>();
  closePanel=output<boolean>();
  filters=output<Filter>();
  filtersSeleted=input<Filter>({});
  selectedCategories:number[]=[];

  filtersEffect=effect(()=>{
    console.log('Categorias del padre ', this.filtersSeleted().categories);
    const categories=this.filtersSeleted()?.categories ?? [];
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

  apply(){
    this.filters.emit({
      categories: this.selectedCategories
    });
    this.close();
  }
}
