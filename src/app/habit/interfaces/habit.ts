import { User } from "@auth/interfaces/user"
import { Category } from "./category"
import { Mission } from "./mission";

export interface Habit {
    idHabit: number,
    name: string,
    description: string,
    visibility: boolean
    color: string,
    category?: Category,
    creator?: User,
    total_levels?: number;
    total_missions?: number;
    created_at?: string;
    updated_at?: string;
    owner?: boolean,
    likesCount?: number;
    commentsCount?: number;
}

export interface HabitPublic extends Habit {
    levels: Level[];
    userHasLiked?: boolean;
    likesCount?: number;
    userIsSubscribed?: false;
}

export interface HabitDetail extends Habit {
    current_level: number;
    levels: Level[];
    subscription: Subscription;
}

export interface Level {
    idLevel: number;
    levelNumber: number;
    name: string;
    completed: boolean;
    description?: string,
    missions: Mission[];
}

export interface Subscription {
    started_at: string;
    leave_date?: string;
    completed_at?: string;
    days_active: number;

}

export interface HabitLibrary extends Habit {
    leave_date: Date | null | string,
    completed_at: Date | null | string,
    // is_owner?: boolean,
}