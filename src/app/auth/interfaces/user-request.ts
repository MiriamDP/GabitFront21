export interface UserRequest {
    idUser: number,
    username: string,
    email: string,
    photo: string|null|File,
}
