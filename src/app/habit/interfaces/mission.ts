export interface Mission {
    idMission: number;
  name: string;
  description: string;
  points: number;
  completed: boolean;
  completed_at?: Date;
}
