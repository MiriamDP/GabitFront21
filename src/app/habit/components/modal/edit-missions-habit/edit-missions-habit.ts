import { JsonPipe, Plural } from '@angular/common';
import { Component, effect, inject, input, output } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideDynamicIcon, LucideCircleMinus, LucideCirclePlus, LucideSquareX } from '@lucide/angular';
import { ErrorMessageInput } from '@shared/components/error-message-input/error-message-input';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { AVAILABLE_COLORS } from '@shared/interfaces/available-colors';
import { PluralPipe } from '@shared/pipes/plural-pipe';
import { allLevelsHaveMissionValidator } from '@shared/validators/allLevelsHaveMission.validator copy';
import { inArrayValidator } from '@shared/validators/inArray.validator';
import { of, tap } from 'rxjs';
import { HabitDetail, Habit, Level } from 'src/app/habit/interfaces/habit';
import { HabitEditMapper } from 'src/app/habit/mapper/habit-edit.mapper';
import { HabitService } from 'src/app/habit/services/habit-service';
import { LevelMissionService } from 'src/app/habit/services/level-mission-service';
import { ErrorState } from "@shared/components/error-state/error-state";

@Component({
	selector: 'app-edit-missions-habit',
	imports: [ErrorMessageInput, LoadSpinner, LucideDynamicIcon, ReactiveFormsModule, LucideCircleMinus, LucideCirclePlus, PluralPipe, JsonPipe, LoadSpinner, ErrorState, LucideSquareX],
	templateUrl: './edit-missions-habit.html',
	styleUrls: ['./edit-missions-habit.css','../../../../shared/styles/forms.css'],
})
export class EditMissionsHabit {
	private habitSvc = inject(HabitService);
	private fb = inject(FormBuilder);
	private levelSvc = inject(LevelMissionService);
	habit = input.required<HabitDetail | Habit>();
	levels!: Level[];
	close = output<boolean>();
	submit = output<boolean>();
	id!: number;
	expandedLevels: boolean[] = [];
	levelDetails: FormArray = this.fb.array([]);
	missionsForm: FormArray = this.fb.array([], allLevelsHaveMissionValidator);
	activeLevelIndex:number=-1;

	levelsResource = rxResource({
		params: () => ({ idHabit: this.habit().idHabit }),
		stream: ({ params }) => {
			return this.levelSvc.getAllLevelsAndMissions(params.idHabit).pipe(
				tap(resp => {

					//creamos los form group
					resp.forEach(level => {
						this.levelDetails.push(this.fb.group({
							idLevel:[level.idLevel],
							name: [level.name],
							levelNumber: [level.levelNumber],
						}));

						this.missionsForm.push(this.fb.array([])); //añadidmos el array de misiones del nivel al array de misiones
						level.missions!.forEach(mission=>{
							(this.missionsForm.at(-1) as FormArray).push(this.fb.group({
								idMission:[mission.idMission],
								description: [mission.description, [Validators.required, Validators.minLength(5)]],
								points: [mission.points, [Validators.required, Validators.min(1)]],
							}))
						})

					});



				})
			)
		}
	})

	get levelFormGroups(): FormGroup[] {
		return this.levelDetails.controls as FormGroup[];
	}

	getMissionsInALevel(levelIndex: number): number {
		return (this.missionsForm.at(levelIndex) as FormArray).length
	}

	getMissionsLevelArray(levelIndex: number): FormArray {
		return this.missionsForm.at(levelIndex) as FormArray
	}
	getMissionsLevelArrayFormGroup(levelIndex: number): FormGroup[] {
		return (this.missionsForm.at(levelIndex) as FormArray).controls as FormGroup[]
	}

	addMission(levelIndex: number) {
		const missionArrayLevel = this.missionsForm.at(levelIndex) as FormArray;
		missionArrayLevel.push(this.createMissionFormGroup());
		this.expandedLevels[levelIndex] = true;
	}

	createMissionFormGroup(): FormGroup {
    return this.fb.group({
        idMission: [null],
        description: ['', [Validators.required, Validators.minLength(5)]],
        points: [10, [Validators.required, Validators.min(1)]],
    })
}

	removeMission(levelIndex: number, missionIndex: number) {
		const missionsArray = this.getMissionsLevelArray(levelIndex);
		missionsArray.removeAt(missionIndex);
	}


	onClose() {
		this.close.emit(true);
	}

	toggleOpenLevel(levelIndex: number){
		this.activeLevelIndex=levelIndex;
	}

	onSubmit() {
    this.missionsForm.markAllAsTouched();
    if (this.missionsForm.valid) {
        let missionsEdited = HabitEditMapper.missionLevelToEditRequest(this.missionsForm, this.levelDetails);
        console.log(missionsEdited);
        this.levelSvc.editMissions(missionsEdited, this.habit().idHabit).subscribe({
          next:()=>{
            this.submit.emit(true);
            this.close.emit(true);
            console.log('Se ha actualizado correctamente');
          },
          error:(err)=>{
            console.error('Ha ocurrido un error');
            console.error(err);
          }
        })
    }
}
}
