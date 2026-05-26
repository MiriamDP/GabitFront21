import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { ApiResponse } from '@shared/interfaces/api-response';
import { map, Observable, of, tap } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Habit, HabitDetail, HabitLibrary, HabitPublic } from '../interfaces/habit';
import { HabitSuscribed } from '../interfaces/habit-suscribed';
import { UserStats } from '../interfaces/user-stats';
import { User } from '@auth/interfaces/user';
import { Category, CategoryResponse } from '../interfaces/category';
import { ICONS_AVAILABLE } from '@utils/lucide-icons-availables';
import { HabitCreationRequest } from '../interfaces/habit-creation-request';
import { ApiPaginatedResponse } from '@shared/interfaces/api-paginated-response';
import { HabitPaginated, HabitSubscribedPaginated } from '../interfaces/habit-paginated';
import { Params } from '@shared/interfaces/params';

const baseUrl = `${environment.baseUrl}/habits`;
const baseUrl2 = `${environment.baseUrl}`;

@Injectable({
  providedIn: 'root',
})
export class HabitService {
  private http = inject(HttpClient);

  publicHabitsCache = signal([]);
  suscribedHabitsCache = signal<HabitSuscribed[]>([]); //cache con los habitos en seguimiento del usuario
  categoriesCache = signal<Category[]>([]);
  refreshLibrary=signal(0);


  getUserHabits(): Observable<HabitSuscribed[]> {
    if (this.suscribedHabitsCache().length > 0) {
      return of(this.suscribedHabitsCache()); //devolvemos un observable con la cache
    }
    return this.http.get<ApiResponse<HabitSuscribed[]>>(`${baseUrl}`).pipe(
      map(resp => resp.data),
      tap(resp => {
        this.suscribedHabitsCache.set(resp); //tras obtener los datos seteamos la cache
      })
    );
  }

  getUserHabitsFiltered(params: Params):Observable<HabitSubscribedPaginated> {
    const { page = 1, search = '', categories = [] } = params;

    let httpParams = new HttpParams().set('page', page).set('search', search);
    return this.http.get<ApiPaginatedResponse<HabitSuscribed[]>>(`${baseUrl}`, { params: httpParams }).pipe(
      tap(resp=>console.log(resp)),
      map(resp => ({ habits: resp.data, pages: resp.meta.last_page, total: resp.meta.total })),
    )
  }

  getUserStats(): Observable<UserStats> {
    return this.http.get<ApiResponse<UserStats>>(`${baseUrl}/stats`).pipe(
      map(resp => resp.data)
    )
  }

  getHabitById(id: string): Observable<HabitDetail> {
    return this.http.get<ApiResponse<HabitDetail>>(`${baseUrl}/${id}/detail`).pipe(
      map(resp => resp.data)
    );
  }

  getAllPublicHabits(params: Params):Observable<HabitPaginated> {
    const { page = 1, search = '', categories = [], owner=false, subscription='not-subscribed' } = params;

    console.log('params: ', params);
    console.log('propietario: ', params.owner);

    let httpParams = new HttpParams().set('page', page).set('search', search).set('owner',owner).set('subscription',subscription);

    categories.forEach((c: number) => {
      httpParams = httpParams.append('categories', c);
    })

    console.log('Parametros',httpParams);


    return this.http.get<ApiPaginatedResponse<Habit[]>>(`${baseUrl}/public`, { params: httpParams }).pipe(
      map(resp => ({ habits: resp.data, pages: resp.meta.last_page, total: resp.meta.total })),
    )
  }

  //esta quizas deberia ser una peticion put
  completeMission(misionId: number): Observable<any> {
    return this.http.post(`${baseUrl2}/missions/${misionId}/complete`, {}).pipe(
      //actualizamos la cache
      tap(() => {
        this.suscribedHabitsCache.set([])
        this.getUserHabits().subscribe();
      })
    );
  }

  getHabitsByFilter(filter: string):Observable<HabitLibrary[]> {
    switch (filter) {
      case 'created': return this.getUserCreatedHabits(); break;
      case 'paused': return this.getUserPausedHabits(); break;
      default: return this.getCompletedHabits();
    }
  }

  getUserHabitsLibrary(params: Params) {
    const { page = 1, filter = '' } = params;

    let httpParams = new HttpParams().set('page', page).set('filter', filter);
    return this.http.get<ApiPaginatedResponse<HabitLibrary[]>>(`${baseUrl}/library`, { params: httpParams }).pipe(
      tap(resp=>console.log(resp)),
      map(resp => ({ habits: resp.data, pages: resp.meta.last_page, total: resp.meta.total })),
    )
  }

  getUserCreatedHabits(): Observable<HabitLibrary[]> {
    return this.http.get<ApiResponse<HabitLibrary[]>>(`${baseUrl}/created-by-user`).pipe(
        map(resp => resp.data)
    );
}

 getUserPausedHabits(): Observable<HabitLibrary[]> {
    return this.http.get<ApiResponse<HabitLibrary[]>>(`${baseUrl}/paused`).pipe(
        map(resp => resp.data)
    );
}

  getCompletedHabits(): Observable<HabitLibrary[]> {
    return this.http.get<ApiResponse<HabitLibrary[]>>(`${baseUrl}/completed`).pipe(
        map(resp => resp.data)
    );
}

  deleteHabit(habitId: number) {
    return this.http.delete(`${baseUrl}/${habitId}/delete`).pipe(
      tap(() => {
        this.suscribedHabitsCache.set([]);
        this.getUserHabits().subscribe();
      })
    );
  }

  leaveHabit(habitId: number) {
    return this.http.patch(`${baseUrl}/${habitId}/leave`, {}).pipe(
      tap(() => {
        this.suscribedHabitsCache.set([]);
        this.getUserHabits().subscribe();
      })
    );
  }

  restartHabit(habitId: number) {
    return this.http.patch(`${baseUrl}/${habitId}/restart`, {}).pipe(
      tap(() => {
        this.suscribedHabitsCache.set([]);
        this.getUserHabits().subscribe();
      })
    );
  }
  getCategories(): Observable<Category[]> {
    return this.http.get<CategoryResponse>(`${baseUrl2}/categories`).pipe(
      map(resp => resp.data),
      tap(categories => this.categoriesCache.set(categories))
    );
  }

  createHabit(habit: HabitCreationRequest): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${baseUrl}`, habit).pipe(
      tap(() => {
        this.suscribedHabitsCache.set([]);
        this.getUserHabits().subscribe();
      })
    );
  }

  getPublicDetail(id: string): Observable<HabitPublic> {
    return this.http.get<ApiResponse<HabitPublic>>(`${baseUrl}/public/${id}/detail`).pipe(
      map(resp => resp.data),
      tap(resp=>console.log(resp))
    );
  }

  suscribeTo(id: number) {
    return this.http.post<ApiResponse<any>>(`${baseUrl}/subscribe/${id}`, {});
  }

  editHabitGeneralInfo(habit: Habit, id: number) {
    return this.http.patch<ApiResponse<any>>(`${baseUrl}/${id}/edit-info`, habit).pipe(
      tap(() => {
        this.suscribedHabitsCache.set([]);
        this.getUserHabits().subscribe();
      })
    );
  }
}
