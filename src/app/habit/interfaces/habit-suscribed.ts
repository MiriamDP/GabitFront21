import { Habit } from "./habit";

export interface HabitSuscribed extends Habit {
    completed_levels: number,
    completed_missions: number,
    current_level: number,
    current_level_missions: number,
    current_level_completed: number,
    days_active: number,
    author: {
        username: string,
    },
}