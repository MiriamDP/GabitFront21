export interface Mission {
    idMission: number;
  name: string;
  description: string;
  points: number;
  icon: string;
  type: string;
  completed: boolean;
  completed_at?: Date;
}
