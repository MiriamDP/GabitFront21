import { AchievementTypes } from "../types/achievementTypes";
import { MissionTypes } from "../types/missionTypes"

export interface HabitCreationRequest {
    name: string,
    description: string,
    category: number,
    color: string,
    visibility: boolean,

    levels?: LevelRequest[],
    achievements?: AchievementRequest[]
}

export interface LevelRequest{
    name:string,
    levelNumber: number,
    description:string,
    missions: MissionRequest[],
    achievements: AchievementRequest[]|null,
}

export interface MissionRequest{
    levelNumber: number;
    name: string,
    description: string,
    icon: string,
    points: number,
    type: MissionTypes,
    achievements: AchievementRequest[]|null,
}

export interface AchievementRequest{
    name: string,
    description: string,
    icon: string,
    type: AchievementTypes,
    level: number|null,
    mission:number|null,
}

export interface AchievementForm extends AchievementRequest{
    levelMission: number|null,
}
