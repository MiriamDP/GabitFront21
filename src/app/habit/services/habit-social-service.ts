import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { HabitLikeResponse, HabitComment, CommentsPage } from '../interfaces/social';
import { environment } from 'src/environments/environment';

const API_BASE = `${environment.baseUrl}`;

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface ApiPaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: {
    currentPage: number;
    lastPage: number;
    total: number;
  };
}

@Injectable({ providedIn: 'root' })
export class HabitSocialService {
  private http = inject(HttpClient);
  private apiUrl = `${API_BASE}/habits`;

  private likesCache = signal<Map<number, { liked: boolean; count: number }>>(new Map());

  getLikeState(idHabit: number) {
    return this.likesCache().get(idHabit);
  }

  private updateCache(idHabit: number, liked: boolean, count: number) {
    const next = new Map(this.likesCache());
    next.set(idHabit, { liked, count });
    this.likesCache.set(next);
  }

  toggleLike(idHabit: number, currentlyLiked: boolean): Observable<HabitLikeResponse> {
    const req$ = currentlyLiked
      ? this.http.delete<ApiResponse<HabitLikeResponse>>(`${this.apiUrl}/${idHabit}/like`)
      : this.http.post<ApiResponse<HabitLikeResponse>>(`${this.apiUrl}/${idHabit}/like`, {});

    return req$.pipe(
      map(res => res.data),
      tap(res => this.updateCache(idHabit, res.liked, res.likesCount))
    );
  }

  getComments(idHabit: number, page = 1): Observable<CommentsPage> {
    return this.http
      .get<ApiPaginatedResponse<HabitComment>>(`${this.apiUrl}/${idHabit}/comments?page=${page}`)
      .pipe(
        map(res => ({ data: res.data, meta: res.meta }))
      );
  }

  createComment(idHabit: number, content: string): Observable<HabitComment> {
    return this.http
      .post<ApiResponse<HabitComment>>(`${this.apiUrl}/${idHabit}/comments`, { content })
      .pipe(map(res => res.data));
  }

  deleteComment(idHabit: number, idComment: number): Observable<void> {
    return this.http
      .delete<ApiResponse<null>>(`${this.apiUrl}/${idHabit}/comments/${idComment}`)
      .pipe(map(() => undefined));
  }
}