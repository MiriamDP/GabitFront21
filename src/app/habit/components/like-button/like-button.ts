import { Component, input, signal, inject, OnInit } from '@angular/core';
import { LucideHeart } from '@lucide/angular';
import { HabitSocialService } from '../../services/habit-social-service';

@Component({
  selector: 'app-like-button',
  imports: [LucideHeart],
  templateUrl: './like-button.html',
  styleUrl: './like-button.css',
})
export class LikeButton implements OnInit {
  private socialSvc = inject(HabitSocialService);

  idHabit = input.required<number>();
  initialLiked = input<boolean>(false);
  initialCount = input<number>(0);
  size = input<'sm' | 'md'>('md');

  liked = signal(false);
  count = signal(0);
  loading = signal(false);
  popping = signal(false);

  ngOnInit() {
    const cached = this.socialSvc.getLikeState(this.idHabit());
    if (cached) {
      this.liked.set(cached.liked);
      this.count.set(cached.count);
    } else {
      this.liked.set(this.initialLiked());
      this.count.set(this.initialCount());
    }
  }

  onToggle(event: Event) {
    event.stopPropagation();
    event.preventDefault();

    if (this.loading()) return;

    const prevLiked = this.liked();
    const prevCount = this.count();
    const newLiked = !prevLiked;

    this.liked.set(newLiked);
    this.count.set(prevCount + (newLiked ? 1 : -1));
    this.loading.set(true);

    if (newLiked) {
      this.popping.set(true);
      setTimeout(() => this.popping.set(false), 400);
    }

    this.socialSvc.toggleLike(this.idHabit(), prevLiked).subscribe({
      next: (res) => {
        this.liked.set(res.liked);
        this.count.set(res.likesCount);
        this.loading.set(false);
      },
      error: () => {
        this.liked.set(prevLiked);
        this.count.set(prevCount);
        this.loading.set(false);
      },
    });
  }
}