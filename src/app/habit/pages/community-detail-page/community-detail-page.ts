import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { of, tap } from 'rxjs';
import { HabitService } from '../../services/habit-service';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { HabitDescription } from '../../components/habit-description/habit-description';
import { AllLevelsPublic } from '../../components/all-levels-public/all-levels-public';
import { PublicMissionsLevel } from '../../components/public-missions-level/public-missions-level';
import { ErrorState } from '@shared/components/error-state/error-state';
import { LikeButton } from '../../components/like-button/like-button';
import { CommentsSection } from '../../components/comments-section/comments-section';
import { AuthService } from '@auth/services/auth-service';

@Component({
  selector: 'app-community-detail-page',
  imports: [
    LoadSpinner,
    HabitDescription,
    AllLevelsPublic,
    PublicMissionsLevel,
    ErrorState,
    LikeButton,
    CommentsSection,
  ],
  templateUrl: './community-detail-page.html',
  styleUrl: './community-detail-page.css',
})
export class CommunityDetailPage {
  private habitSvc = inject(HabitService);
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private authSvc = inject(AuthService);

  levelSelected = signal(0);
  showSuscriptionBtn = signal(true);
  showLeaveBtn = signal(false);

  // Usuario logueado, viene del AuthService
  currentUser = this.authSvc.user;

  habitResource = rxResource({
    params: () => {
      const id = this.activatedRoute.snapshot.paramMap.get('id') ?? '';
      return { id: id };
    },
    stream: ({ params }) => {
      if (params.id === '') return of(null);
      return this.habitSvc.getPublicDetail(params.id).pipe(
        tap(resp=>resp.userIsSubscribed?this.showSuscriptionBtn.set(true):this.showSuscriptionBtn.set(false))
      );
    },
  });

  suscribeToHabit(idHabit: number) {
    this.habitSvc.suscribeTo(idHabit).subscribe({
      next: () => {
        this.showSuscriptionBtn.set(false);
        this.showLeaveBtn.set(true);
        this.router.navigate(['/my-gabit/habit', idHabit]);
      },
    });
  }
}