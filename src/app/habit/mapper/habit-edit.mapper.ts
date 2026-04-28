import { FormArray, FormGroup } from "@angular/forms";
import { AchievementForm, AchievementRequest, HabitCreationRequest, LevelRequest, MissionRequest } from "../interfaces/habit-creation-request";
import { Habit } from "../interfaces/habit";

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
}