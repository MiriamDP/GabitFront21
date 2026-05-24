import { Component, input, output } from '@angular/core';
import { HabitComment } from '../../interfaces/social';
import { RelativeDatePipe } from '@shared/pipes/relative-date-pipe';
import { User } from '@auth/interfaces/user';
import { LucideTrash2 } from '@lucide/angular';

@Component({
  selector: 'app-comment-card',
  imports: [RelativeDatePipe, LucideTrash2],
  templateUrl: './comment-card.html',
  styleUrl: './comment-card.css',
})
export class CommentCard {
  comment=input.required<HabitComment>();
  user=input.required<User>();
  deleteComment=output<number>();

  canDelete(comment: HabitComment): boolean {
    const user = this.user();
    return !!user && user.idUser === comment.idUser;
  }

  delete(){
    this.deleteComment.emit(this.comment().idComment);
  }
}
