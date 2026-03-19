import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { ApiResponse } from '@shared/interfaces/api-response';
import { map, Observable, of, tap } from 'rxjs';
import { environment } from 'src/environments/environment.development';
import { Habit } from '../interfaces/habit';
import { HabitSuscribed } from '../interfaces/habit-suscribed';
import { UserStats } from '../interfaces/user-stats';
import { User } from '@auth/interfaces/user';

const baseUrl=`${environment.baseUrl}/habits`;

@Injectable({
  providedIn: 'root',
})
export class HabitService {
  private http=inject(HttpClient);

  publicHabitsCache=signal([]);
  suscribedHabitsCache=signal<HabitSuscribed[]>([]); //cache con los habitos en seguimiento del usuario
  
  getUserHabits(): Observable<HabitSuscribed[]> {
    if(this.suscribedHabitsCache().length>0){
      return of(this.suscribedHabitsCache()); //devolvemos un observable con la cache
    }
    return this.http.get<ApiResponse<HabitSuscribed[]>>(`${baseUrl}`).pipe(
      map(resp=>resp.data),
      tap(resp=>{
        this.suscribedHabitsCache.set(resp); //tras obtener los datos seteamos la cache
        console.log(resp);
      })
    );
  }

  getUserStats():Observable<UserStats>{
    return this.http.get<ApiResponse<UserStats>>(`${baseUrl}/stats`).pipe(
      map(resp=>resp.data),
      tap(resp=>console.log('Stats ',resp))
    )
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
