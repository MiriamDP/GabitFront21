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

  editMissions(data:any, id: number):Observable<any>{
    return this.http.patch(`${baseUrl}/${id}/edit-missions`,data);
  }
}
