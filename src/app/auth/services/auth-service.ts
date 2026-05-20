import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { AuthResponse } from '@auth/interfaces/auth-response';
import { LoginRequest } from '@auth/interfaces/login-request';
import { SignUpRequest } from '@auth/interfaces/sign-up-request';
import { User } from '@auth/interfaces/user';
import { UserRequest } from '@auth/interfaces/user-request';
import { UserResponse } from '@auth/interfaces/user-response';
import { catchError, map, Observable, of, tap, throwError } from 'rxjs';
import { HabitService } from 'src/app/habit/services/habit-service';
import { environment } from 'src/environments/environment';

const baseUrl = environment.baseUrl;
type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private habitSvc=inject(HabitService);
  private _user = signal<User | null>(JSON.parse(localStorage.getItem('user')??'null'));
  private _token = signal<string | null>(localStorage.getItem('token'));

  private _authStatus = signal<AuthStatus>('checking');

  /*estas señales computadas sirven para usarlas en otros componentes 
  pero no permiten modificar el valor de la señal original
  privada cuyo valor viene del backend*/
  user = computed(() => this._user());
  token = computed(() => this._token());
  isAdmin = computed(() => this._user()?.rol == 'admin' ? true : false);

  checkStatusResource = rxResource({
    stream: () => this.checkStatus()
  });

  authStatus = computed<AuthStatus>(() => {
    if (this._authStatus() === 'checking') {
      return 'checking';
    }
    if (this._user()) {
      return 'authenticated';
    }
    return 'not-authenticated'
  });


  login(credentials: LoginRequest): Observable<boolean> {
    return this.http.post<AuthResponse>(`${baseUrl}/login`, credentials).pipe(
        //si la respuesta no tiene errores
        tap(resp => {
            this._user.set(resp.data.user);
            this._token.set(resp.data.access_token);
            localStorage.setItem('token', resp.data.access_token);
            localStorage.setItem('user', JSON.stringify(resp.data.user));
        }),
        map(() => true),
        catchError((error: any) => {
            return of(false);
        })
    );
}

  //esta añadiendo en una de las ramas mias
  checkStatus(): Observable<boolean> {
    const token = localStorage.getItem('token');
    if (!token) {
      this.logout();
      return of(false);
    }

    //añadir aqui una cache para no hacer peticiones todo el tiempo para el estado
    //lo ideal seria una cookie que caduque cada cierto tiempo
    //de forma que si la cookie esta no hace la peticion
    //pero si no esta la hace
    return this.http.get<AuthResponse>(`${baseUrl}/check-status`, {
      headers: {
        Authorization: `Bearer ${token}`,
      }
    }).pipe(
      tap(resp => {
        //no se setean el resto porque en la respuesta solo obtenemos true o false
        // this._user.set(resp.user);
        this._authStatus.set('authenticated');
        //las seteamos del local storage y no del backend porque en el backend solo obtenemos true o false, podriamos hacerlo desde el backend
        this._token.set(localStorage.getItem('token'));
        this._user.set(JSON.parse(localStorage.getItem('user')??'null'));
      }),
      map(() => true), 
      catchError((error: any) => {
        this.logout();
        return of(false)
      })
    );
  }

  //esta podria ser una peticion get ya que no hay informacion sensible ni hay datos que enviar
  logout() {
    return this.http.post(`${baseUrl}/logout`, {}).pipe(
      tap(() => {
        this._user.set(null);
        this._token.set(null);
        this._authStatus.set('not-authenticated');

        localStorage.removeItem('token');
        localStorage.removeItem('user');

        this.habitSvc.publicHabitsCache.set([]);
        this.habitSvc.suscribedHabitsCache.set([]);

      })
    )
  }

  //registro
 signUp(data: SignUpRequest): Observable<any> {
    return this.http.post<AuthResponse>(`${baseUrl}/register`, data).pipe(
        tap(resp => {
            this._user.set(resp.data.user);
            this._token.set(resp.data.access_token);
            localStorage.setItem('token', resp.data.access_token);
            localStorage.setItem('user', JSON.stringify(resp.data.user));
        }),
        map(() => true),
        catchError((error: HttpErrorResponse) => {
            return of(error.error.message);
        })
    );
}

  updateUser(newData: UserRequest, id: number): Observable<UserResponse> {
    return this.http.put<UserResponse>(`${baseUrl}/user/${id}`, newData).pipe(
        tap((resp) => {
            this._user.set(resp.data.user);
            localStorage.setItem('user', JSON.stringify(resp.data.user));
        })
    );
}

  deleteUser(){
    return this.http.delete(`${baseUrl}/user/${this._user()?.idUser}`).pipe(
      tap(()=>{
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        this._user.set(null);
        this._token.set(null);
        this._authStatus.set('not-authenticated');
        this.habitSvc.publicHabitsCache.set([]);
        this.habitSvc.suscribedHabitsCache.set([]);
      })
    );
  }
}
