import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { environment } from 'src/environments/environment.development';
import { AchievementResponse } from '../interfaces/achievement-response';
import { Achievement } from '../interfaces/achievement';
import { rxResource } from '@angular/core/rxjs-interop';
import { ICONS_AVAILABLE } from '@utils/lucide-icons-availables';
import { LucideStar } from '@lucide/angular';

const baseUrl=environment.baseUrl;

@Injectable({
  providedIn: 'root',
})
export class AchievementService {
  private http=inject(HttpClient);
  private _completedAchievements=signal<Achievement[]>([]);
  private _uncompletedAchievements=signal<Achievement[]>([]);

  completedAchievements=computed(()=>this._completedAchievements())
  uncompletedAchievements=computed(()=>this._uncompletedAchievements())

  getAchievements(): Observable<AchievementResponse>{
    const url = `${baseUrl}/achievements`;
    return this.http.get<AchievementResponse>(url).pipe(
      tap((resp:AchievementResponse)=>{
        const completed=resp.completed;
        const uncompleted=resp.uncompleted;
        completed.forEach(achi => {
          achi.icon=ICONS_AVAILABLE[achi.icon as string] ?? LucideStar;
        });
        uncompleted.forEach(achi => {
          achi.icon=ICONS_AVAILABLE[achi.icon as string] ?? LucideStar;
        });

        resp.completed=completed;
        resp.uncompleted=uncompleted;
      }),
      tap(resp=>{
        this._uncompletedAchievements.set(resp.uncompleted);
        this._completedAchievements.set(resp.completed);
      })
    );
  }
  
}
