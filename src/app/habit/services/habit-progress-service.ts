import { computed, Injectable, signal } from '@angular/core';
import { Level } from '../interfaces/habit';
import { Mission } from '../interfaces/mission';
import { Achievement } from '../interfaces/achievement';

@Injectable({
  providedIn: 'root',
})
export class HabitProgressService {
  levels=signal<Level[]>([]);
  currentLevel=signal<number>(0);
  levelSelected=signal<Level>({
    idLevel: 0,
    levelNumber: 0,
    name: '',
    description:'',
    completed: false,
    missions: []
  });
  missions=computed(()=>this.levelSelected().missions);
  showModal=signal<boolean>(false);
  achievements=signal<Achievement[]>([]);

  isLevelUnlocked(level: Level):boolean{
    if (level.levelNumber === 1) return true;
    const previousLevel = this.levels().find(l => l.levelNumber === level.levelNumber - 1);
    return previousLevel?.completed ?? false;
  }

  isCurrentLevel(level: Level): boolean {
    return level.levelNumber === this.currentLevel();
  }

  getLevelProgress(level:Level)
  {
    if (level.completed) return 100;

    // Si no hay misiones, no hay progreso (o es 0%)
    if (!level.missions || level.missions.length === 0) return 0;

    // 1. Calcular Puntos Totales del Nivel (Suma de los puntos de todas las misiones)
    const totalPoints = level.missions.reduce((sum, mission) => sum + (mission.points || 0), 0);

    // Evitar división por cero
    if (totalPoints === 0) return 0;

    // 2. Calcular Puntos Obtenidos 
    const earnedPoints = level.missions
      .filter(mission => mission.completed)
      .reduce((sum, mission) => sum + (mission.points || 0), 0);

    return Math.min((earnedPoints / totalPoints) * 100, 100);
  }

  get totalMissions(): number {
    return this.levelSelected().missions?.length || 0;
  }

  get completedMissions(): number {
    if (!this.levelSelected().missions) return 0;
    return this.levelSelected().missions.filter(m => m.completed).length;
  }

  get currentPoints(): number {
    if (!this.levelSelected().missions) return 0;
    return this.levelSelected().missions
      .filter(m => m.completed)
      .reduce((sum, mission) => sum + (mission.points || 0), 0);
  }

  get totalPoints(): number {
    if (!this.levelSelected().missions) return 0;
    return this.levelSelected().missions
      .reduce((sum, mission) => sum + (mission.points || 0), 0);
  }

  get completionPercentage(): number {
    if (this.totalMissions === 0) return 0;
    if (this.levelSelected().completed) return 100;

    return Math.round((this.completedMissions / this.totalMissions) * 100);
  }

  get levelStatus(): 'completed' | 'in-progress' | 'not-started' {
    if (this.levelSelected().completed) return 'completed';
    if (this.completedMissions > 0) return 'in-progress';
    return 'not-started';
  }

  get statusMessage(): string {
    if (this.levelSelected().completed) {
      return 'Nivel completado';
    }

    const remaining = this.totalMissions - this.completedMissions;
    if (remaining === 1) {
      return 'Solo falta 1 misión';
    }

    return `Faltan ${remaining} misiones para completar`;
  }

 get statusIcon(): string {
  if (this.levelSelected().completed) return 'CircleCheck';
  if (this.completedMissions > 0) return 'Zap';
  return 'CircleAlert';
}

  get isLevelCompleted(): boolean {
    return this.levelSelected().completed ?? false;
  }

  completedMission(id: number) {
    this.levelSelected.update(level => {
    const updatedMissions = level.missions.map(m =>
      m.idMission === id ? { ...m, completed: true } : m
    );

    const allCompleted = updatedMissions.every(m => m.completed);

    const updatedLevel = {
      ...level,
      missions: updatedMissions,
      completed: allCompleted
    };

    this.levels.update(levels =>
      levels.map(l =>
        l.idLevel === updatedLevel.idLevel ? updatedLevel : l
      )
    );

    if (allCompleted) {
      const nextLevelNumber = level.levelNumber + 1;
      const maxLevelNumber = this.levels().length;
      if (nextLevelNumber <= maxLevelNumber) {
        this.currentLevel.set(nextLevelNumber); // desbloquea el siguiente nivel
        this.showModal.set(true);
      }
    }

    return updatedLevel;
  });
}

closeModal(){
  this.showModal.set(false);

}

}
