import { Component, input, signal, inject, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { rxResource } from '@angular/core/rxjs-interop';
import { LucideMessageCircle, LucideSend, LucideTrash2 } from '@lucide/angular';
import { HabitSocialService } from '../../services/habit-social-service';
import { HabitComment } from '../../interfaces/social';
import { User } from '@auth/interfaces/user';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { ErrorState } from '@shared/components/error-state/error-state';

@Component({
  selector: 'app-comments-section',
  imports: [
    FormsModule,
    LucideMessageCircle,
    LucideSend,
    LucideTrash2,
    LoadSpinner,
    ErrorState,
  ],
  templateUrl: './comments-section.html',
  styleUrl: './comments-section.css',
})
export class CommentsSection {
  private socialSvc = inject(HabitSocialService);

  idHabit = input.required<number>();
  // Recibimos el User real (puede ser null si no hay sesión activa)
  currentUser = input<User | null>(null);

  private localComments = signal<HabitComment[]>([]);
  private deletedIds = signal<Set<number>>(new Set());

  newComment = signal('');
  submitting = signal(false);

  commentsResource = rxResource({
    params: () => ({ idHabit: this.idHabit() }),
    stream: ({ params }) => this.socialSvc.getComments(params.idHabit, 1),
  });

  visibleComments = computed(() => {
    const fromServer = this.commentsResource.value()?.data ?? [];
    const local = this.localComments();
    const deleted = this.deletedIds();
    return [...local, ...fromServer].filter(c => !deleted.has(c.idComment));
  });

  totalComments = computed(() => {
    const serverTotal = this.commentsResource.value()?.meta.total ?? 0;
    return serverTotal + this.localComments().length - this.deletedIds().size;
  });

  get newCommentValue() { return this.newComment(); }
  set newCommentValue(v: string) { this.newComment.set(v); }

  charCount = computed(() => this.newComment().length);
  canSubmit = computed(() =>
    this.newComment().trim().length > 0 && !this.submitting()
  );

  submit() {
    const content = this.newComment().trim();
    if (!content || this.submitting()) return;

    this.submitting.set(true);
    this.socialSvc.createComment(this.idHabit(), content).subscribe({
      next: (created) => {
        this.localComments.update(curr => [created, ...curr]);
        this.newComment.set('');
        this.submitting.set(false);
      },
      error: () => this.submitting.set(false),
    });
  }

  delete(idComment: number) {

    this.deletedIds.update(curr => new Set(curr).add(idComment));

    this.socialSvc.deleteComment(this.idHabit(), idComment).subscribe({
      error: () => {
        this.deletedIds.update(curr => {
          const next = new Set(curr);
          next.delete(idComment);
          return next;
        });
      },
    });
  }

  canDelete(comment: HabitComment): boolean {
    const user = this.currentUser();
    return !!user && user.idUser === comment.idUser;
  }

  formatDate(iso: string): string {
    const date = new Date(iso);
    const diffMs = Date.now() - date.getTime();
    const mins = Math.floor(diffMs / 60000);
    const hours = Math.floor(diffMs / 3600000);
    const days = Math.floor(diffMs / 86400000);

    if (mins < 1) return 'ahora';
    if (mins < 60) return `hace ${mins} min`;
    if (hours < 24) return `hace ${hours} h`;
    if (days < 7) return `hace ${days} d`;
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  }
}