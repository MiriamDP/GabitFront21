import { Level } from "./habit";

export interface Mission {
    idMission: number;
  description: string;
  points: number;
  completed: boolean;
  completed_at?: Date,
  level?: Level; 
}