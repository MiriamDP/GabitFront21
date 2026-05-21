import { Achievement } from "./achievement";

/**
 * Datos del payload (lo que viene dentro de response.data).
 */
export interface AchievementsData {
    completed?: Achievement[],
    uncompleted?: Achievement[],
}

/**
 * Respuesta completa de GET /achievements.
 */
export interface AchievementResponse {
    success: boolean,
    message: string,
    data: AchievementsData,
}