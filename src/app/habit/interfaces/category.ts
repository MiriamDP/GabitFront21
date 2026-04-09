import { LucideIconInput } from "@lucide/angular";

export interface Category {
    idCategory: number;
    name: string,
    icon: string|LucideIconInput,
    color: string,
}

export interface CategoryResponse{
    data: Category[],
    success: boolean,
    message?: string,
}