import { FormArray, FormGroup } from "@angular/forms";
import { AchievementForm, AchievementRequest, HabitCreationRequest, LevelRequest, MissionRequest } from "../interfaces/habit-creation-request";
import { Habit, Level } from "../interfaces/habit";
import { Mission } from "../interfaces/mission";

export class HabitEditMapper{
    static habitFormToHabitEditRequest(habitForm: FormGroup, id: number):Habit{
        return {
            idHabit: id,
            name: habitForm.get('name')?.value,
            description: habitForm.get('description')?.value,
            category: habitForm.get('category')?.value,
            color: habitForm.get('color')?.value,
            visibility: habitForm.get('isPublic')?.value,
        }
    }

    static missionLevelToEditRequest(missionsForm: FormArray, levelForms: FormArray, id: number){
        let levelsControls=levelForms.controls;
        let missionLevelControls=missionsForm.controls;
        let levels=[];
        
        for(let i=0;i<levelsControls.length;i++){
            let missionAtLevel=(missionLevelControls[i] as FormArray).controls;
            let missions:any[]=[];
            missionAtLevel.forEach(m=>{
                missions.push({
                    idMission: m.get('idMission')?.value??null,
                    description: m.get('description')?.value,
                    points: m.get('points')?.value
                })
            });
            // console.log(`Misiones nivel ${i}`, missions);
            levels.push({
                idLevel:levelsControls[i].get('idLevel')?.value,
                missions: missions,
            })
        }

        return{
            idHabit: id,
            levels: levels
        }
    }

    static levelsToEditRequest(levelsForm: FormArray){
        let levels=levelsForm.controls;
        let levelsRequest=[];
        for(let i=0;i<levels.length;i++){
            const actualLevel=levels.at(i);
            levelsRequest.push({
                idLevel: actualLevel?.get('idLevel')?.value??null,
                name: actualLevel?.get('name')?.value,
                description: actualLevel?.get('description')?.value,
                levelNumber: i+1
            });
        }

        return levelsRequest;
    }
}