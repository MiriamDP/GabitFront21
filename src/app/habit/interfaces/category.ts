export interface Category {
    idCategory: number;
    name: string,
    icon: string,
    color: string,
}

export interface CategoryResponse{
    data: Category[],
    success: boolean,
    message?: string,
}