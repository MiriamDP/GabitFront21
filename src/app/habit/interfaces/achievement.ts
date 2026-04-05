import { LucideIconInput } from "@lucide/angular";
import { Habit, Level } from "./habit";
import { Mission } from "./mission";

export interface Achievement {
    idAchievement:  number;
    name:           string;
    description:    string;
    icon:           string|LucideIconInput;
    idHabit?:        number | null;
    idLevel?:        number | null;
    idMission?:      number | null;
    habit?:          Habit | null;
    level?:          Level | null;
    mission?:        Mission | null;
    created_at:     null | string;
    updated_at:     null | string;
    pivot?:          AchievementPivot;
}

export interface AchievementPivot {
    idAchievement: number;
    idUser:        number;
    date:          string;
    created_at:    string;
    updated_at:    string;
}

export interface AchievementCompleted{}