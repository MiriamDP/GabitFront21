import { User } from "@auth/interfaces/user"
import { Category } from "./category"

export interface Habit {
    idHabit: number,
    name: string,
    description: string,
    visibility: boolean
    category?: Category,
    creator?: User,
    color: string,

    total_levels?: number;
    total_missions?: number;
    created_at?: string;
    updated_at?: string;
}
