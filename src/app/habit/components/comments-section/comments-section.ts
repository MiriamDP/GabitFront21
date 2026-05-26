import { Component, input, signal, inject, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { rxResource } from '@angular/core/rxjs-interop';
import { LucideMessageCircle, LucideSend } from '@lucide/angular';
import { HabitSocialService } from '../../services/habit-social-service';
import { HabitComment } from '../../interfaces/social';
import { User } from '@auth/interfaces/user';
import { LoadSpinner } from '@shared/components/load-spinner/load-spinner';
import { ErrorState } from '@shared/components/error-state/error-state';
import { CommentCard } from "../comment-card/comment-card";

@Component({
  selector: 'app-comments-section',
  imports: [
    FormsModule,
    LucideMessageCircle,
    LucideSend,
    LoadSpinner,
    ErrorState,
    CommentCard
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

}