import { Habit } from "./habit";
import { HabitSuscribed } from "./habit-suscribed";

export interface HabitPaginated {
    habits: Habit[],
    pages: number,
    total: number,
}
export interface HabitSubscribedPaginated {
    habits: HabitSuscribed[],
    pages: number,
    total: number,
}
