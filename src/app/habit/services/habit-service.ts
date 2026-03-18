import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { ApiResponse } from '@shared/interfaces/api-response';
import { map, Observable, tap } from 'rxjs';
import { environment } from 'src/environments/environment.development';
import { Habit } from '../interfaces/habit';
import { HabitSuscribed } from '../interfaces/habit-suscribed';

const baseUrl=`${environment.baseUrl}/habits`;

@Injectable({
  providedIn: 'root',
})
export class HabitService {
  private http=inject(HttpClient);

  publicHabitsCache=signal([]);
  
  getUserHabits(): Observable<HabitSuscribed[]> {
    return this.http.get<ApiResponse<HabitSuscribed[]>>(`${baseUrl}`).pipe(
      map(resp=>resp.data),
      tap(resp=>{
        console.log(resp);
      })
    );
  }

  getAllPublicHabits()
  {
    return this.http.get<ApiResponse<Habit[]>>(`${baseUrl}/public`).pipe(
      map(resp=>resp.data),
      tap(resp=>{
        console.log(resp);
      }
      ),
      
    )
  }

}
