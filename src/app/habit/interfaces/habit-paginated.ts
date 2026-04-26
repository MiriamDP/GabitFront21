import { Habit } from "./habit";

export interface HabitPaginated {
    habits: Habit[],
    pages: number,
}
