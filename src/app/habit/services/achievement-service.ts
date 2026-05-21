import { HttpClient, HttpParams } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AchievementResponse } from '../interfaces/achievement-response';
import { Achievement } from '../interfaces/achievement';
import { Params } from '@shared/interfaces/params';
import { ApiPaginatedResponse } from '@shared/interfaces/api-paginated-response';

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

 getAchievements(params: Params) {
        const { page = 1, filter = '' } = params;

    let httpParams = new HttpParams().set('page', page).set('filter', filter);
    const url = `${baseUrl}/achievements`;
    return this.http.get<ApiPaginatedResponse<Achievement[]>>(url, { params: httpParams });
}

}