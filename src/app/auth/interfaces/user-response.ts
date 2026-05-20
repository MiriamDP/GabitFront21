import { User } from "./user";

/**
 * Lo que va dentro de response.data.
 */
export interface UserResponseData {
    user: User,
}

/**
 * Respuesta completa de PUT /user/{id}.
 */
export interface UserResponse {
    success: boolean,
    message: string,
    data: UserResponseData,
}