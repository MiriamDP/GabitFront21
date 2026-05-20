import { User } from "./user";

/**
 * Lo que viene dentro de response.data en /login y /register.
 */
export interface AuthResponseData {
    access_token: string;
    token_type: string;
    user: User;
}

/**
 * Respuesta completa de /login y /register.
 */
export interface AuthResponse {
    success: boolean;
    message: string;
    data: AuthResponseData;
}