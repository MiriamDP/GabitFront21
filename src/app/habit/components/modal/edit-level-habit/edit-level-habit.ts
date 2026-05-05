import { Component, inject, input, output } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormBuilder, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideCircleMinus, LucideSquareX } from '@lucide/angular';
import { of, tap } from 'rxjs';
import { HabitDetail, Habit, Level } from 'src/app/habit/interfaces/habit';
import { HabitEditMapper } from 'src/app/habit/mapper/habit-edit.mapper';
import { HabitService } from 'src/app/habit/services/habit-service';
import { LevelMissionService } from 'src/app/habit/services/level-mission-service';
import { LoadSpinner } from "@shared/components/load-spinner/load-spinner";
import { ErrorState } from "@shared/components/error-state/error-state";

@Component({
  selector: 'app-edit-level-habit',
  imports: [ReactiveFormsModule, LucideCircleMinus, LucideSquareX, LoadSpinner, ErrorState],
  templateUrl: './edit-level-habit.html',
  styleUrls: ['./edit-level-habit.css','../../../../shared/styles/forms.css'],
})
export class EditLevelHabit {
	private fb = inject(FormBuilder);
	private levelSvc = inject(LevelMissionService);
	habit = input.required<HabitDetail | Habit>();
	close = output<boolean>();
	submit = output<boolean>();
  levelsForm:FormArray=this.fb.array([]);

  levelsResource=rxResource({
    params:()=>({idHabit: this.habit().idHabit}),
    stream:({params})=>{
      return this.levelSvc.getAllLevels(params.idHabit).pipe(
        tap(resp=>{
          resp.forEach(level => {
						this.levelsForm.push(this.fb.group({
							idLevel:[level.idLevel],
							name: [level.name],
							levelNumber: [level.levelNumber],
              description: [level.description]
						}));
					});
        })
      );
    }
  })

  addLevel(){
    this.levelsForm.push(this.fb.group({
							idLevel:[null],
							name: ['',[Validators.required, Validators.minLength(3)]],
							levelNumber: [this.levelsForm.controls.length+1],
              description: ['',[Validators.required, Validators.min(10)]]
						}));
  }

  deleteLevel(index: number){
    this.levelsForm.removeAt(index);
  }

  onClose(){
    this.close.emit(true);
  }

  onSubmit(){
    console.log(this.levelsForm.controls);
    this.levelsForm.markAllAsTouched();
    if(this.levelsForm.valid){
      let editedLevels=HabitEditMapper.levelsToEditRequest(this.levelsForm);
      this.levelSvc.editLevels(editedLevels, this.habit().idHabit).subscribe({
        next:()=>{
          this.submit.emit(true);
          this.close.emit(true);
        },
        error:(err)=>{
          console.log(err);
        }
      })

    }
  }
}
