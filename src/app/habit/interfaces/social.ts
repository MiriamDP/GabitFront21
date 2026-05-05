export interface HabitLikeResponse {
  liked: boolean;
  likesCount: number;
}

export interface HabitComment {
  idComment: number;
  idHabit: number;
  idUser: number;
  user: {
    idUser: number;
    username: string;
    avatarUrl?: string;
  };
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface CommentsPage {
  data: HabitComment[];
  meta: {
    currentPage: number;
    lastPage: number;
    total: number;
  };
}