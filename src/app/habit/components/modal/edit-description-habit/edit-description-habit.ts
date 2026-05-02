import { Component, effect, inject, input, output } from '@angular/core';
import { Habit, HabitDetail } from 'src/app/habit/interfaces/habit';
import { ErrorMessageInput } from "@shared/components/error-message-input/error-message-input";
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { HabitService } from 'src/app/habit/services/habit-service';
import { LoadSpinner } from "@shared/components/load-spinner/load-spinner";
import { LucideDynamicIcon, LucideSquareX } from '@lucide/angular';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { inArrayValidator } from '@shared/validators/inArray.validator';
import { AVAILABLE_COLORS } from '@shared/interfaces/available-colors';
import { HabitCreationMapper } from 'src/app/habit/mapper/habit-creation.mapper';
import { HabitEditMapper } from 'src/app/habit/mapper/habit-edit.mapper';

@Component({
  selector: 'app-edit-description-habit',
  imports: [ErrorMessageInput, LoadSpinner, LucideDynamicIcon, ReactiveFormsModule, LucideSquareX],
  templateUrl: './edit-description-habit.html',
  styleUrls: ['./edit-description-habit.css','../../../../shared/styles/forms.css'],
})
export class EditDescriptionHabit {
  private habitSvc=inject(HabitService);
  private fb=inject(FormBuilder);
  habit=input.required<HabitDetail|Habit>();
  close = output<boolean>();
  submit=output<boolean>();
  availableColors=AVAILABLE_COLORS;
  id!:number;

  initEffect=effect(()=>{
    const habit=this.habit();
    this.generalInfoForm.patchValue({
      name: habit.name,
      description: habit.description,
      category: habit.category?.idCategory??0,
      color: habit.color,
      isPublic: habit.visibility
    })
    this.id=habit.idHabit;
  });

  generalInfoForm=this.fb.group({
    name:['',[Validators.required,Validators.minLength(3),Validators.maxLength(50)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
    category: [0, [Validators.required]],
    color: ['#3B82F6', [Validators.required, inArrayValidator(this.availableColors)]],
    isPublic: [false]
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

  onClose(): void {
    this.close.emit(true);
  }

  onSubmit(){
    this.generalInfoForm.markAllAsTouched();
    if(this.generalInfoForm.valid){
      let habitEdited=HabitEditMapper.habitFormToHabitEditRequest(this.generalInfoForm, this.id);
      this.habitSvc.editHabitGeneralInfo(habitEdited, this.id).subscribe({
        next:()=>{
          this.submit.emit(true);
          console.log('Se ha actualizado correctamente');
        },
        error:()=>{
          console.log('Ha ocurrido un error')
        }
      })
    }
  }
}
