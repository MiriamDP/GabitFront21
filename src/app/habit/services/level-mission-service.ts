import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Level } from '../interfaces/habit';
import { ApiResponse } from '@shared/interfaces/api-response';

const baseUrl=`${environment.baseUrl}/habits`;
const baseUrl2=`${environment.baseUrl}`;
@Injectable({
  providedIn: 'root',
})
export class LevelMissionService {
  private http=inject(HttpClient);
  private levelsMissionsCache=signal<Level[]>([]);

  getAllLevelsAndMissions(id: number):Observable<Level[]>{
    return this.http.get<ApiResponse<Level[]>>(`${baseUrl}/${id}/levels-missions`).pipe(map(resp=>resp.data),tap(resp=>this.levelsMissionsCache.set(resp)));
  }

  getAllLevels(id:number):Observable<Level[]>{
    return this.http.get<ApiResponse<Level[]>>(`${baseUrl}/${id}/levels`).pipe(map(resp=>resp.data));
  }

  editMissions(data:any, idHabit: number):Observable<any>{
    return this.http.patch(`${baseUrl}/${idHabit}/edit-missions`,data);
  }

  editLevels(data:any, idHabit:number):Observable<any>{
    return this.http.patch(`${baseUrl}/${idHabit}/edit-levels`,data);
  }
}
